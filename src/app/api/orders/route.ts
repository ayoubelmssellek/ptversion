import { NextResponse } from "next/server";
import { resolvePlan } from "@/data/plans";
import { isMailConfigured, sendOrderEmails } from "@/lib/mail";

type Body = {
  orderId?: string;
  plan?: string;
  connections?: string | number;
  email?: string;
  name?: string;
  whatsapp?: string;
  country?: string;
};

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
    const orderId = String(body.orderId || 4000 + Math.floor(Math.random() * 5000));

    const order = {
      orderId,
      planId: plan.id,
      planLabel: plan.label,
      productName: plan.productName,
      price: plan.price,
      usdPrice: plan.usdPrice,
      connections: plan.connections,
      email,
      name,
      whatsapp: String(body.whatsapp || "").trim(),
      country: String(body.country || "").trim(),
    };

    if (!isMailConfigured()) {
      // Allow checkout to continue in local/dev before SMTP keys are set
      return NextResponse.json({
        ok: true,
        orderId,
        mailSent: false,
        warning: "SMTP not configured yet. Order saved in flow only.",
      });
    }

    const result = await sendOrderEmails(order);
    return NextResponse.json({ ok: true, orderId, mailSent: result.sent });
  } catch (error) {
    console.error("[orders]", error);
    return NextResponse.json(
      { ok: false, error: "Não foi possível processar o email da encomenda. Tente novamente ou contacte o suporte." },
      { status: 500 },
    );
  }
}
