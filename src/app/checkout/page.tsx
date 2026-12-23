"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import { Check, Lock, ShieldCheck } from "lucide-react";
import CheckoutHeader from "@/components/CheckoutHeader";
import MetaPixel from "@/components/MetaPixel";
import { checkoutBenefits, formatMoney, resolvePlan } from "@/data/plans";
import { readMetaCookies, trackPixelEvent } from "@/lib/meta-pixel";
import { payHandoffUrl, successHandoffUrl } from "@/lib/pay-handoff";

type PayMode = "fixed" | "flex" | "open" | "manual";

function CheckoutForm() {
  const params = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<PayMode>("manual");
  const [customAmount, setCustomAmount] = useState("");
  const plan = useMemo(
    () => resolvePlan(params.get("plan"), params.get("connections")),
    [params],
  );

  const needsAmountInput = mode === "open";

  useEffect(() => {
    setCustomAmount(String(plan.price));
    let cancelled = false;
    (async () => {
      try {
        const q = new URLSearchParams({
          plan: plan.id,
          connections: String(plan.connections),
        });
        const res = await fetch(`/api/paycontrol/mode?${q.toString()}`);
        const data = (await res.json()) as { mode?: PayMode };
        if (!cancelled && data.mode) setMode(data.mode);
      } catch {
        if (!cancelled) setMode("manual");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [plan.id, plan.connections, plan.price]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    // Prefixed here (not only by the server's ensureOrderId) so the browser and server
    // InitiateCheckout event_ids are built from the same order id.
    const orderId = `PT-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
    const eventId = `initiate_checkout_${orderId}`;
    const sourcePath = window.location.pathname;
    const payload: Record<string, string | number> = {
      orderId,
      eventId,
      sourcePath,
      plan: plan.id,
      connections: plan.connections,
      email: String(form.get("email") || ""),
      name: String(form.get("firstName") || ""),
      whatsapp: String(form.get("whatsapp") || ""),
      country: String(form.get("country") || ""),
    };

    if (needsAmountInput) {
      payload.amount = String(form.get("amount") || customAmount || plan.price);
    }

    const { fbc, fbp } = readMetaCookies();
    if (fbc) payload.fbc = fbc;
    if (fbp) payload.fbp = fbp;

    const value = needsAmountInput ? Number(payload.amount) || plan.price : plan.price;
    trackPixelEvent("InitiateCheckout", { value, currency: "EUR", source_path: sourcePath }, eventId);

    try {
      const res = await fetch("/api/paycontrol/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        orderId?: string;
        error?: string;
        paymentUrl?: string;
        redirectTo?: string;
        mode?: PayMode;
        openAmountHint?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Não foi possível concluir a encomenda.");
      }

      if (data.paymentUrl) {
        try {
          // Opens payment shell → Stripe. If this throws, fall back to old /obrigado.
          window.location.replace(
            payHandoffUrl(data.paymentUrl, {
              orderId: data.orderId || orderId,
              plan: plan.id,
              connections: plan.connections,
              email: String(payload.email),
              name: String(payload.name),
            }),
          );
          return;
        } catch {
          // continue to old thank-you below
        }
      }

      const q = new URLSearchParams({
        order: data.orderId || orderId,
        plan: plan.id,
        connections: String(plan.connections),
        email: String(payload.email),
        name: String(payload.name),
        whatsapp: String(payload.whatsapp),
        country: String(payload.country),
      });

      // Old method: order created → local /obrigado (WhatsApp), not the payment shell.
      if (data.mode === "manual" && data.redirectTo) {
        window.location.replace(data.redirectTo);
        return;
      }

      if (data.redirectTo) {
        const qs = data.redirectTo.includes("?")
          ? data.redirectTo.slice(data.redirectTo.indexOf("?") + 1)
          : q.toString();
        window.location.replace(successHandoffUrl(new URLSearchParams(qs)));
        return;
      }

      // Safety: still treat as order created (old thank-you).
      window.location.replace(`/obrigado?${q.toString()}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Algo correu mal. Por favor, tente novamente.",
      );
      setSubmitting(false);
    }
  }

  const field =
    "mt-1.5 w-full rounded-[4px] border border-line bg-transparent px-3 py-2.5 text-[15px] text-white outline-none focus:border-white/50";

  const connectionLabel =
    plan.connections === 1 ? "1 ligação" : `${plan.connections} ligações`;

  const payLabel = needsAmountInput
    ? submitting
      ? "A processar…"
      : `Continuar para pagar ${formatMoney(Number(customAmount) || plan.price)}`
    : submitting
      ? "A processar…"
      : `Pagar ${formatMoney(plan.price)}`;

  const payButton = (formAttr?: boolean) => (
    <button
      type="submit"
      form={formAttr ? "checkout-form" : undefined}
      disabled={submitting}
      className="btn btn-solid w-full py-3.5 text-[15px] disabled:opacity-60"
    >
      <Lock size={14} />
      {payLabel}
    </button>
  );

  return (
    <div className="min-h-screen bg-black">
      <MetaPixel />
      <CheckoutHeader step={1} />

      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-10">
        <form id="checkout-form" onSubmit={onSubmit} className="min-w-0 space-y-4">
          <div>
            <h1 className="text-[26px] tracking-[-0.6px] text-white md:text-[30px]">Finalizar encomenda</h1>
            <p className="mt-1 text-[13px] text-muted">Preencha os dados para continuar para o pagamento.</p>
          </div>

          <label className="block text-[13px] text-slate">
            Email <span className="text-white">*</span>
            <input
              required
              type="email"
              name="email"
              className={field}
              placeholder="voce@email.com"
              autoComplete="email"
            />
          </label>

          <label className="block text-[13px] text-slate">
            Nome <span className="text-white">*</span>
            <input required name="firstName" className={field} autoComplete="given-name" />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-[13px] text-slate">
              País <span className="text-white">*</span>
              <select required name="country" defaultValue="Portugal" className={`${field} bg-black`}>
                {["Portugal", "Espanha", "França", "Reino Unido", "Marrocos", "Alemanha", "Outro"].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-[13px] text-slate">
              WhatsApp <span className="text-mid">(opcional)</span>
              <input name="whatsapp" className={field} placeholder="+351…" autoComplete="tel" />
            </label>
          </div>

          {needsAmountInput ? (
            <div className="rounded-[8px] border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-[13px] leading-[1.5] text-amber-50">
              <p className="font-semibold text-white">Valor do plano: {formatMoney(plan.price)}</p>
              <p className="mt-1.5 text-amber-100/90">
                No ecrã seguinte, introduza exatamente este valor.
              </p>
              <label className="mt-3 block text-[13px] text-amber-50">
                Valor (EUR) <span className="text-white">*</span>
                <input
                  required
                  type="number"
                  name="amount"
                  min={1}
                  max={5000}
                  step="0.01"
                  value={customAmount}
                  onChange={(ev) => setCustomAmount(ev.target.value)}
                  className={`${field} border-amber-500/40`}
                />
              </label>
            </div>
          ) : null}

          {error ? (
            <p className="rounded-[6px] border border-red-500/40 bg-red-500/10 px-3 py-2 text-[13px] text-red-200">
              {error}
            </p>
          ) : null}

          <div className="space-y-2 pt-1 lg:hidden">
            {payButton()}
            <p className="flex items-center justify-center gap-1.5 text-[12px] text-muted">
              <ShieldCheck size={13} className="text-white/70" />
              Pagamento seguro · garantia 7 dias
            </p>
          </div>

          <p className="text-[12px] text-muted lg:pt-1">
            <Link href="/precos" className="underline-offset-2 hover:text-white hover:underline">
              Voltar aos preços
            </Link>
          </p>
        </form>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-[10px] border border-line bg-surface p-5">
            <h2 className="text-[15px] font-semibold text-white">Resumo da encomenda</h2>

            <div className="mt-4 flex items-start justify-between gap-3 border-b border-line pb-4">
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-white">{plan.productName}</p>
                <p className="mt-0.5 text-[12px] text-muted">{connectionLabel}</p>
              </div>
              <p className="shrink-0 text-[16px] font-semibold text-white">
                {formatMoney(needsAmountInput ? Number(customAmount) || plan.price : plan.price)}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between text-[15px]">
              <span className="text-slate">Total</span>
              <span className="text-[20px] font-semibold text-white">
                {formatMoney(needsAmountInput ? Number(customAmount) || plan.price : plan.price)}
              </span>
            </div>

            <div className="mt-5 hidden space-y-2 lg:block">
              {payButton(true)}
              <p className="flex items-center justify-center gap-1.5 text-[12px] text-muted">
                <ShieldCheck size={13} className="text-white/70" />
                Pagamento seguro · garantia 7 dias
              </p>
            </div>

            <h3 className="mt-5 text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">
              O que vai receber
            </h3>
            <ul className="mt-3 space-y-2">
              {checkoutBenefits.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] leading-[1.4] text-slate">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pt-green-bright" aria-hidden />
                  {item}
                </li>
              ))}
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
