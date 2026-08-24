import Link from "next/link";
import {
  checkoutHrefForPagamentoUsd,
  type PagamentoUsdPlan,
} from "@/data/pagamento-usd";

export default function PagamentoUsdLanding({ plan }: { plan: PagamentoUsdPlan }) {
  const checkout = checkoutHrefForPagamentoUsd(plan);

  return (
    <div className="min-h-screen bg-black">
      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.08),_transparent_55%)]"
        />
        <div className="relative mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-4 py-16 sm:px-6">
          <p className="text-[13px] font-semibold uppercase tracking-[0.35px] text-slate">
            PortugalIPTV · USD payment
          </p>
          <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">{plan.name}</h1>
          <p className="mt-3 text-[16px] text-slate">
            {plan.durationLabel} · {plan.connections} Connection
          </p>

          <div className="mt-10 border border-line bg-surface px-6 py-8">
            <p className="text-[14px] text-muted">Reference price (EUR)</p>
            <p className="mt-2 text-[48px] tracking-[-1.2px] text-white">€{plan.eurPrice}</p>
            <p className="mt-6 text-[14px] text-muted">Payment / checkout (USD)</p>
            <p className="mt-2 text-[28px] tracking-[-0.6px] text-white">
              Payment: ${plan.usdPrice} USD
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={checkout} className="btn btn-solid w-full sm:w-auto">
              Continue to pay
            </Link>
            <Link href="/precos" className="btn btn-ghost w-full sm:w-auto">
              View EUR prices
            </Link>
          </div>

          <p className="mt-8 text-[13px] leading-[1.45] text-slate">
            EUR is the official reference price. The amount charged at the USD payment checkout for this
            plan is ${plan.usdPrice} USD.
          </p>
        </div>
      </div>
    </div>
  );
}
