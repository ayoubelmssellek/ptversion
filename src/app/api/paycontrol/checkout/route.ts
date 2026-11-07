import { NextResponse } from "next/server";
import { resolvePlan } from "@/data/plans";
import { isMailConfigured, sendOrderEmails } from "@/lib/mail";
import { isMetaCapiConfigured, sendMetaCapiEvent } from "@/lib/meta-capi";
import { shellSuccessReturnUrl } from "@/lib/pay-handoff";
import { ensureOrderId } from "@/lib/market";
import {
  createPaycontrolCheckout,
  getDedicatedLinkId,
  getFlexLinkId,
  getOpenShareUrl,
  isPaycontrolConfigured,
  resolvePlanPayMode,
  toPaycontrolBuyerId,
} from "@/lib/paycontrol";

/** Stripe opened / checkout started — not paid yet. Helps Meta learn abandoners vs buyers. */
async function trackInitiateCheckout(input: {
  orderId: string;
  email: string;
  value: number;
}) {
  if (!isMetaCapiConfigured()) return;
  try {
    await sendMetaCapiEvent({
      eventName: "InitiateCheckout",
      email: input.email,
      orderValue: input.value,
      currency: "EUR",
      orderId: input.orderId,
      eventId: `initiate_checkout_${input.orderId}`,
    });
  } catch (err) {
    console.error("[paycontrol/checkout] meta InitiateCheckout", err);
  }
}

type Body = {
  orderId?: string;
  plan?: string;
  connections?: string | number;
  email?: string;
  name?: string;
  whatsapp?: string;
  country?: string;
  /** Buyer-entered amount (EUR) for flex/open plans without a fixed link. */
  amount?: string | number;
};

function parseAmount(raw: unknown, fallback: number): number {
  if (raw == null || raw === "") return fallback;
  const n = typeof raw === "number" ? raw : Number(String(raw).replace(",", ".").replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.round(n * 100) / 100;
}

/** Old method: order created → local /obrigado (WhatsApp payment), not Stripe. */
function manualObrigadoResponse(input: {
  orderId: string;
  mailSent: boolean;
  planId: string;
  connections: number;
  email: string;
  name: string;
  whatsapp?: string;
  country?: string;
  reason?: string;
}) {
  const q = new URLSearchParams({
    order: input.orderId,
    plan: input.planId,
    connections: String(input.connections),
    email: input.email,
    name: input.name,
  });
  if (input.whatsapp) q.set("whatsapp", input.whatsapp);
  if (input.country) q.set("country", input.country);

  if (input.reason) {
    console.error("[paycontrol/checkout] fallback manual", input.reason);
  }

  return NextResponse.json({
    ok: true,
    orderId: input.orderId,
    mailSent: input.mailSent,
    mode: "manual",
    redirectTo: `/obrigado?${q.toString()}`,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const email = String(body.email || "")
      .trim()
      .toLowerCase();
    const name = String(body.name || "").trim();

    if (!email || !email.includes("@") || !name) {
      return NextResponse.json({ ok: false, error: "Nome e email são obrigatórios." }, { status: 400 });
    }

    const plan = resolvePlan(body.plan, body.connections == null ? null : String(body.connections));
    const orderId = ensureOrderId(
      String(body.orderId || `${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`),
    );
    const mode = resolvePlanPayMode(plan.id);

    const order = {
      orderId,
      planId: plan.id,
      planLabel: plan.label,
      productName: plan.productName,
      price: plan.price,
      connections: plan.connections,
      email,
      name,
      whatsapp: String(body.whatsapp || "").trim(),
      country: String(body.country || "").trim(),
    };

    // Do NOT email on Stripe open — only after PayControl webhook (paid),
    // or on manual/obrigado fallback (WhatsApp order flow).
    let mailSent = false;

    async function sendManualOrderMail() {
      if (!isMailConfigured()) return;
      try {
        const result = await sendOrderEmails(order);
        mailSent = result.sent;
      } catch (err) {
        console.error("[paycontrol/checkout] mail", err);
      }
    }

    // return_url = payment SHELL only (never this IPTV domain).
    const returnUrl = shellSuccessReturnUrl();

    const manual = async (reason?: string) => {
      await sendManualOrderMail();
      return manualObrigadoResponse({
        orderId,
        mailSent,
        planId: plan.id,
        connections: plan.connections,
        email,
        name,
        whatsapp: order.whatsapp,
        country: order.country,
        reason,
      });
    };

    if (!isPaycontrolConfigured() || mode === "manual") {
      return await manual();
    }

    // Fixed product link for this plan.
    const dedicatedId = getDedicatedLinkId(plan.id);
    if (dedicatedId) {
      try {
        const created = await createPaycontrolCheckout({
          linkId: dedicatedId,
          buyerId: toPaycontrolBuyerId(email, orderId),
          orderId,
          amountEuros: plan.price,
          email,
          name,
          returnUrl,
        });

        if (!created.ok || !created.data.url) {
          return await manual(
            created.ok === false
              ? created.body.reason || "fixed checkout failed"
              : "fixed checkout missing url",
          );
        }

        // Stripe path — tell Meta checkout started (not paid). No order email yet.
        await trackInitiateCheckout({ orderId, email, value: plan.price });
        return NextResponse.json({
          ok: true,
          orderId,
          mailSent: false,
          mode: "fixed",
          checkoutId: created.data.id,
          paymentUrl: created.data.url,
        });
      } catch (err) {
        return await manual(err instanceof Error ? err.message : "fixed checkout threw");
      }
    }

    // No dedicated link: buyer confirms/enters amount, then flex API link or open share URL.
    const amount = parseAmount(body.amount, plan.price);
    if (amount < 1 || amount > 5000) {
      return NextResponse.json(
        { ok: false, error: "Indique um valor válido em euros (entre 1 e 5000)." },
        { status: 400 },
      );
    }

    const flexId = getFlexLinkId();
    if (flexId) {
      try {
        const created = await createPaycontrolCheckout({
          linkId: flexId,
          buyerId: toPaycontrolBuyerId(email, orderId),
          orderId,
          amountEuros: amount,
          email,
          name,
          returnUrl,
        });

        if (!created.ok || !created.data.url) {
          return await manual(
            created.ok === false
              ? created.body.reason || "flex checkout failed"
              : "flex checkout missing url",
          );
        }

        await trackInitiateCheckout({ orderId, email, value: amount });
        return NextResponse.json({
          ok: true,
          orderId,
          mailSent: false,
          mode: "flex",
          amount,
          checkoutId: created.data.id,
          paymentUrl: created.data.url,
        });
      } catch (err) {
        return await manual(err instanceof Error ? err.message : "flex checkout threw");
      }
    }

    const openUrl = getOpenShareUrl();
    if (openUrl) {
      await trackInitiateCheckout({ orderId, email, value: amount });
      return NextResponse.json({
        ok: true,
        orderId,
        mailSent: false,
        mode: "open",
        amount,
        expectedAmount: plan.price,
        paymentUrl: openUrl,
        openAmountHint: `No ecrã seguinte, introduza exatamente ${amount.toFixed(2)} EUR.`,
      });
    }

    return await manual("no payment link configured");
  } catch (error) {
    console.error("[paycontrol/checkout]", error);
    return NextResponse.json(
      { ok: false, error: "Não foi possível iniciar o pagamento. Tente novamente ou contacte o suporte." },
      { status: 500 },
    );
  }
}
