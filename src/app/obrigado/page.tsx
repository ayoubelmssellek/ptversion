"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef } from "react";
import CheckoutHeader from "@/components/CheckoutHeader";
import { site } from "@/data/content";
import { formatMoney, resolvePlan } from "@/data/plans";
import { trackMetaPurchase } from "@/lib/track-meta-purchase";
import { getWhatsAppIntl } from "@/lib/whatsapp";

function ThankYouContent() {
  const params = useSearchParams();
  const order = params.get("order") || "";
  const name = params.get("name") || "";
  const email = params.get("email") || "";
  const customerWhatsapp = params.get("whatsapp") || "";
  const paidReturn = params.get("paid") === "1";
  const plan = useMemo(
    () => resolvePlan(params.get("plan"), params.get("connections")),
    [params],
  );
  const tracked = useRef(false);

  // Client trigger → /api/meta-capi (server hashes email + posts to Meta).
  // Same eventId as the PayControl paid webhook so Meta can dedupe.
  useEffect(() => {
    if (!paidReturn || tracked.current || !order) return;
    tracked.current = true;
    void trackMetaPurchase({
      eventName: "Purchase",
      email: email || undefined,
      orderValue: plan.price,
      currency: "EUR",
      orderId: order,
      eventId: `purchase_${order}`,
      // Do not send this IPTV page URL — server uses a neutral domain for Meta.
    });
  }, [paidReturn, order, email, plan.price]);

  const connectionLabel =
    plan.connections === 1 ? "1 ligação" : `${plan.connections} ligações`;

  const whatsappMessage = [
    `Olá PortugalIPTV 👋`,
    ``,
    paidReturn
      ? `Concluí o pagamento no website e preciso da ativação.`
      : `Acabei de fazer uma encomenda no website.`,
    `• Encomenda: #${order}`,
    `• Plano: ${plan.productName}`,
    `• Ligações: ${plan.connections}`,
    `• Preço: ${formatMoney(plan.price)}`,
    name ? `• Nome: ${name}` : null,
    email ? `• Email: ${email}` : null,
    customerWhatsapp ? `• WhatsApp: ${customerWhatsapp}` : null,
    ``,
    paidReturn
      ? `Por favor, confirmem o pagamento e enviem os dados de ativação.`
      : `Por favor, enviem-me o link de pagamento e os detalhes de ativação.`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="min-h-screen bg-black">
      <CheckoutHeader step={2} />

      <div className="mx-auto w-full max-w-lg px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="text-[26px] tracking-[-0.6px] text-white md:text-[30px]">
          {paidReturn ? `Encomenda #${order}` : `Encomenda #${order} recebida`}
        </h1>
        <p className="mt-2 text-[14px] leading-[1.45] text-slate">
          {paidReturn
            ? "Se o pagamento foi concluído, a ativação segue por email ou WhatsApp — estamos online 24/7."
            : "Prima WhatsApp para receber o link de pagamento e ativar — estamos online 24/7."}
        </p>

        <div className="mt-5 rounded-[8px] border border-line bg-surface px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[15px] font-medium text-white">{plan.productName}</p>
              <p className="mt-0.5 text-[12px] text-muted">{connectionLabel}</p>
            </div>
            <p className="shrink-0 text-[18px] font-semibold text-white">{formatMoney(plan.price)}</p>
          </div>
          {email ? (
            <p className="mt-2 truncate text-[12px] text-muted">
              Email da encomenda: <span className="text-slate">{email}</span>
            </p>
          ) : null}
        </div>

        <Link
          href={`https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex w-full items-center justify-center rounded-[4px] bg-[#25D366] py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#20BD5A]"
        >
          {paidReturn ? "Pedir ativação no WhatsApp" : "Pagar via WhatsApp"}
        </Link>

        <div className="mt-4 rounded-[8px] border border-line px-4 py-3 text-[13px] leading-[1.5] text-slate">
          <p className="font-medium text-white">Não tem WhatsApp?</p>
          <p className="mt-1">
            Sem problema — contactamo-lo por email
            {email ? (
              <>
                {" "}
                em <span className="text-white">{email}</span>
              </>
            ) : (
              " no endereço que indicou no checkout"
            )}
            {paidReturn
              ? ", com a confirmação e a ativação. Pode também escrever para "
              : ", com o link de pagamento e a ativação. Pode também escrever para "}
            <a href={`mailto:${site.email}`} className="text-white underline-offset-2 hover:underline">
              {site.email}
            </a>
            .
          </p>
        </div>

        <p className="mt-6 text-center text-[12px] text-muted">
          <Link href="/" className="underline-offset-2 hover:text-white hover:underline">
            Voltar ao início
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-slate">A carregar…</div>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
