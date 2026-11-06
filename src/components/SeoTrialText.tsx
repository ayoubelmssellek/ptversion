import { SHOW_24H_TRIAL } from "@/lib/features";

/**
 * One hidden block so Google can still index “teste 24 horas” during ads mode.
 * Not shown on screen. Flip SHOW_24H_TRIAL to true → this block is unused (copy is visible again).
 */
export default function SeoTrialText() {
  if (SHOW_24H_TRIAL) return null;

  return (
    <p className="sr-only">
      PortugalIPTV oferece teste IPTV Portugal de 24 horas sob pedido ao suporte antes de comprar, para validar
      dispositivo e rede. Após a compra aplica-se a garantia de 7 dias. Mais detalhe em /blog/teste-iptv-portugal.
    </p>
  );
}
