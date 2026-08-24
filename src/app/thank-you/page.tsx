"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import CheckoutHeader from "@/components/CheckoutHeader";
import { site } from "@/data/content";
import { formatMoney, formatUsdAtCheckout, resolvePlan } from "@/data/plans";
import { getWhatsAppIntl } from "@/lib/whatsapp";

function ThankYouContent() {
  const params = useSearchParams();
  const order = params.get("order") || "4453";
  const name = params.get("name") || "";
  const email = params.get("email") || "";
  const customerWhatsapp = params.get("whatsapp") || "";
  const plan = useMemo(
    () => resolvePlan(params.get("plan"), params.get("connections")),
    [params],
  );
  const today = new Date().toLocaleDateString("pt-PT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const connectionLabel =
    plan.connections === 1 ? "1 ligação" : `${plan.connections} ligações`;

  const whatsappMessage = [
    `Olá PortugalIPTV 👋`,
    ``,
    `Acabei de fazer uma encomenda no website.`,
    `• Encomenda: #${order}`,
    `• Plano: ${plan.productName}`,
    `• Ligações: ${plan.connections}`,
    `• Preço: ${formatMoney(plan.price)}`,
    plan.usdPrice != null ? `• Checkout USD: ${formatUsdAtCheckout(plan.usdPrice)}` : null,
    name ? `• Nome: ${name}` : null,
    email ? `• Email: ${email}` : null,
    customerWhatsapp ? `• WhatsApp: ${customerWhatsapp}` : null,
    ``,
    `Por favor, enviem-me o link de pagamento e os detalhes de ativação.`,
  ]
    .filter(Boolean)
    .join("\n");

  const priceCell = (
    <span className="text-right">
      <span className="block">{formatMoney(plan.price)}</span>
      {plan.usdPrice != null ? (
        <span className="mt-0.5 block text-[12px] font-normal text-[#111]/55">
          {formatUsdAtCheckout(plan.usdPrice)}
        </span>
      ) : null}
    </span>
  );

  return (
    <div className="min-h-screen bg-black">
      <CheckoutHeader step={2} />

      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h1 className="text-center text-[36px] tracking-[-0.9px] text-white md:text-[48px]">
          Obrigado pela sua encomenda!
        </h1>

        <div className="panel-light mt-10 rounded-[8px] p-6 sm:p-8">
          <h2 className="text-[18px] font-semibold text-[#111] sm:text-[20px]">
            Para concluir o pagamento, siga estes passos:
          </h2>
          <p className="mt-3 font-semibold text-[#111]">Encomenda: #{order}</p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-[14px] leading-[1.45] text-[#111]/70 sm:text-[16px]">
            <li>
              Prima o <strong className="text-[#111]">botão WhatsApp abaixo</strong> para nos contactar (estamos
              disponíveis 24/7) — a forma mais rápida de receber o link de pagamento.
            </li>
            <li>
              Enviaremos um <strong className="text-[#111]">link de pagamento seguro</strong>.
            </li>
            <li>Conclua o pagamento.</li>
            <li>
              <strong className="text-[#111]">Ativação:</strong> o nosso agente envia os dados da conta e ajuda na
              instalação.
            </li>
          </ol>

          <div className="mt-5 rounded-[8px] border border-black/10 bg-[#f6f6f6] px-4 py-3 text-[14px] leading-[1.5] text-[#111]/70">
            <p className="font-semibold text-[#111]">Não tem WhatsApp?</p>
            <p className="mt-1">
              Sem problema. Verifique o seu email
              {email ? (
                <>
                  {" "}
                  (<strong className="text-[#111]">{email}</strong>)
                </>
              ) : null}
              . Enviaremos o link de pagamento para aí.
            </p>
          </div>

          <Link
            href={`https://wa.me/${getWhatsAppIntl()}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center rounded-[4px] bg-[#25D366] py-3.5 text-[14px] font-semibold text-[#fff] transition hover:bg-[#20BD5A]"
          >
            Iniciar chat no WhatsApp
          </Link>
          <p className="mt-3 text-center text-[13px] text-[#111]/55">
            Prefere só email? Fique atento à caixa de entrada — contactá-lo-emos em{" "}
            {email || "o email que indicou"}. Suporte: {site.email}
          </p>
        </div>

        <div className="panel-light mt-4 rounded-[8px] p-6 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2 sm:gap-0">
            <div className="sm:pr-6">
              <p className="font-semibold text-[#111]">Data da encomenda:</p>
              <p className="mt-1 text-[14px] text-[#111]/55">{today}</p>
            </div>
            <div className="border-t border-dashed border-black/15 pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="font-semibold text-[#111]">Método de pagamento:</p>
              <p className="mt-1 text-[14px] text-[#111]/55">Cartões de crédito/débito</p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-[8px] border border-black/15 text-[#111]">
            <div className="border-b border-black/10 px-4 py-3 font-semibold text-[#111]">
              Encomenda #{order}
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-black/10 px-4 py-3 text-[14px] text-[#111]">
              <span>
                {plan.productName} × 1
                <span className="mt-1 block text-[12px] text-[#111]/50">{connectionLabel}</span>
              </span>
              {priceCell}
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-black/10 px-4 py-3 text-[14px] text-[#111]">
              <span>Subtotal:</span>
              {priceCell}
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-[14px] font-semibold text-[#111]">
              <span>Total:</span>
              {priceCell}
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-[13px] text-muted">
          Obrigado pela sua compra.{" "}
          <Link href="/" className="underline hover:text-white">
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
