"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useMemo, useState } from "react";
import { Check, CreditCard, Crosshair, Lock, ShieldCheck } from "lucide-react";
import CheckoutHeader from "@/components/CheckoutHeader";
import { checkoutBenefits, formatMoney, formatUsdAtCheckout, resolvePlan } from "@/data/plans";

function CheckoutForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const plan = useMemo(
    () => resolvePlan(params.get("plan"), params.get("connections")),
    [params],
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    const orderId = String(4000 + Math.floor(Math.random() * 5000));
    const payload = {
      orderId,
      plan: plan.id,
      connections: plan.connections,
      email: String(form.get("email") || ""),
      name: String(form.get("firstName") || ""),
      whatsapp: String(form.get("whatsapp") || ""),
      country: String(form.get("country") || ""),
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; orderId?: string; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Não foi possível concluir a encomenda.");
      }

      const q = new URLSearchParams({
        order: data.orderId || orderId,
        plan: plan.id,
        connections: String(plan.connections),
        email: payload.email,
        name: payload.name,
        whatsapp: payload.whatsapp,
        country: payload.country,
      });
      router.push(`/thank-you?${q.toString()}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Algo correu mal. Por favor, tente novamente.",
      );
      setSubmitting(false);
    }
  }

  const field =
    "mt-2 w-full rounded-[4px] border border-line bg-transparent px-4 py-3 text-[16px] text-white outline-none focus:border-white/50";

  const connectionLabel =
    plan.connections === 1 ? "1 ligação" : `${plan.connections} ligações`;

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
      <CheckoutHeader step={1} />

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <form onSubmit={onSubmit} className="space-y-10">
          <h1 className="text-[32px] tracking-[-0.8px] text-white md:text-[40px]">
            Checkout — finalizar encomenda
          </h1>
          <section>
            <h2 className="text-[24px] text-white">Informação do cliente</h2>
            <label className="mt-5 block text-[14px] text-slate">
              Endereço de email <span className="text-white">*</span>
              <input required type="email" name="email" className={field} placeholder="voce@email.com" />
            </label>
          </section>

          <section>
            <h2 className="text-[24px] text-white">Dados de faturação</h2>
            <div className="mt-5 space-y-4">
              <label className="block text-[14px] text-slate">
                Nome <span className="text-white">*</span>
                <input required name="firstName" className={field} />
              </label>
              <label className="block text-[14px] text-slate">
                País / Região <span className="text-white">*</span>
                <select
                  required
                  name="country"
                  defaultValue="Portugal"
                  className={`${field} bg-black`}
                >
                  {[
                    "Portugal",
                    "Espanha",
                    "França",
                    "Reino Unido",
                    "Marrocos",
                    "Alemanha",
                    "Outro",
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-[14px] text-slate">
                Número de WhatsApp para suporte rápido{" "}
                <span className="text-mid">(opcional)</span>
                <input name="whatsapp" className={field} placeholder="O seu número WhatsApp" />
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-[24px] text-white">A sua encomenda</h2>
            <div className="panel-light mt-5 overflow-hidden rounded-[8px]">
              <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-black/10 px-5 py-4 text-[14px] font-semibold text-[#111]">
                <span>Produto</span>
                <span>Subtotal</span>
              </div>
              <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-black/10 px-5 py-4 text-[14px] text-[#111]">
                <span>
                  {plan.productName} x 1
                  <span className="mt-1 block text-[12px] text-[#111]/70">{connectionLabel}</span>
                </span>
                {priceCell}
              </div>
              <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-black/10 px-5 py-3 text-[14px] text-[#111]">
                <span>Subtotal</span>
                {priceCell}
              </div>
              <div className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4 text-[16px] font-semibold text-[#111]">
                <span>Total</span>
                {priceCell}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[24px] text-white">Pagamento</h2>
            <div className="panel-light mt-5 rounded-[8px] border border-black/10 p-4">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="flex items-center gap-3 text-[14px] font-semibold text-[#111]">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#111] bg-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#111]" />
                  </span>
                  Cartões de crédito/débito
                </span>
                <span className="flex flex-wrap gap-1.5 text-[10px] font-semibold uppercase tracking-[0.35px]">
                  {["Visa", "MC", "Amex", "Disc"].map((c) => (
                    <span
                      key={c}
                      className="rounded-[4px] border border-black/15 bg-[#f3f4f6] px-1.5 py-0.5 text-[#111]"
                    >
                      {c}
                    </span>
                  ))}
                </span>
              </label>
              <p className="mt-4 text-[14px] leading-[1.45] text-[#111]/70">
                Pague com segurança com qualquer cartão de crédito ou débito, Apple Pay ou Google Pay. O
                pagamento no checkout é processado em USD
                {plan.usdPrice != null ? ` (${formatUsdAtCheckout(plan.usdPrice)})` : ""}; o preço
                oficial do plano é {formatMoney(plan.price)}. Os dados da conta são enviados por WhatsApp
                ou email após o pagamento.
              </p>
            </div>
          </section>

          {error ? (
            <p className="rounded-[8px] border border-red-500/40 bg-red-500/10 px-4 py-3 text-[14px] text-red-200">
              {error}
            </p>
          ) : null}

          <button type="submit" disabled={submitting} className="btn btn-solid w-full py-4 disabled:opacity-60">
            <Lock size={14} />
            {submitting
              ? "A processar encomenda…"
              : `Finalizar encomenda ${formatMoney(plan.price)}${
                  plan.usdPrice != null ? ` · ${formatUsdAtCheckout(plan.usdPrice)}` : ""
                }`}
          </button>
          <p className="text-center text-[13px] text-muted">
            Pagamento seguro.{" "}
            <Link href="/" className="underline hover:text-white">
              Voltar ao início
            </Link>
          </p>
        </form>

        <aside className="space-y-10 lg:pt-1">
          <div>
            <h2 className="text-[24px] text-white">O que vai receber</h2>
            <p className="mt-3 text-[14px] leading-[1.45] text-slate">
              Streaming de alta qualidade com canais em direto, desporto e PPV, mais uma enorme biblioteca VOD.
            </p>
            <ul className="mt-5 space-y-2.5">
              {checkoutBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-slate">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[24px] text-white">Compre com confiança</h2>
            <div className="mt-4 border border-line bg-surface p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[8px] border border-line text-center text-[10px] font-semibold uppercase leading-tight text-white">
                  7 Dias
                  <br />
                  Garantia
                </div>
                <div>
                  <p className="font-semibold text-white">Garantia de reembolso de 7 dias!</p>
                  <p className="mt-2 text-[14px] leading-[1.45] text-slate">
                    Se não ficar satisfeito nos primeiros 7 dias, peça um reembolso de acordo com a nossa Política de
                    Reembolso.
                  </p>
                </div>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-[14px] text-slate">
              <li className="flex items-center gap-3">
                <ShieldCheck size={16} className="text-white" /> Checkout protegido por SSL
              </li>
              <li className="flex items-center gap-3">
                <Crosshair size={16} className="text-white" /> Suporte disponível 24/7
              </li>
              <li className="flex items-center gap-3">
                <CreditCard size={16} className="text-white" /> Várias opções de pagamento
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-slate">
          A carregar checkout…
        </div>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}
