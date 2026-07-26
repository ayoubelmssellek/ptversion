import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import RenewForm from "@/components/RenewForm";
import RelatedContent from "@/components/RelatedContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Renovar assinatura IPTV Portugal",
  description:
    "Renovar IPTV Portugal: prolongue a assinatura PortugalIPTV sem perder o login. Email ou utilizador — planos e upgrade de ligações à parte.",
  path: "/renew",
});

export default function RenewPage() {
  return (
    <div className="section-shell py-16 md:py-24">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Renovar IPTV", path: "/renew" },
        ]}
      />
      <p className="label">Clientes existentes</p>
      <h1 className="mt-4 text-[40px] tracking-[-1.2px] text-white md:text-[48px]">
        Renovar assinatura IPTV Portugal
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] text-slate">
        Esta página é só para quem já tem conta PortugalIPTV e quer prolongar o acesso. Se ainda não é cliente, vá a{" "}
        <Link href="/subscriptions" className="text-white underline-offset-4 hover:underline">
          Comprar IPTV Portugal
        </Link>{" "}
        — planos e preços de primeira compra estão lá, não aqui.
      </p>

      <section className="mt-10 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
        <h2 className="text-[20px] text-white">O que acontece ao renovar</h2>
        <p>
          Ao renovar, mantém em regra o mesmo utilizador e a mesma configuração no player (Smarters, Smart TV, Fire
          Stick). Não precisa de reinstalar tudo — só garantir que o período fica ativo. Se quiser{" "}
          <strong className="text-white">mais ligações</strong> (passar de 1 para 2, por exemplo), indique no pedido ou
          escolha o plano certo na página de subscrições e fale com o suporte para alinhar a conta.
        </p>
        <p>
          Renovar a tempo evita o clássico “caiu no intervalo do jogo”. Se a data de fim está próxima, use o formulário
          abaixo com o email da compra ou o utilizador Xtream.
        </p>
      </section>

      <RenewForm />

      <section className="mt-12 max-w-3xl space-y-4 text-[15px] leading-7 text-slate">
        <h2 className="text-[20px] text-white">Renovar vs comprar de novo</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Renovar:</strong> já tem login — prolonga o mesmo acesso.
          </li>
          <li>
            <strong className="text-white">Comprar plano novo:</strong> primeira vez, ou quer mudar duração/ligações
            via checkout em /subscriptions.
          </li>
        </ul>
        <p>
          Dúvidas de preço?{" "}
          <Link href="/blog/iptv-portugal-preco-planos" className="text-white underline-offset-4 hover:underline">
            IPTV Portugal preço e planos
          </Link>
          . Problemas técnicos após renovar?{" "}
          <Link
            href="/blog/iptv-nao-funciona-buffering-portugal"
            className="text-white underline-offset-4 hover:underline"
          >
            Checklist de buffering
          </Link>
          .
        </p>
      </section>

      <RelatedContent
        title="Ajuda adicional"
        links={[
          {
            href: "/subscriptions",
            label: "Ver planos (compra nova)",
            description: "Durações e número de ligações.",
          },
          {
            href: "/installation-guides",
            label: "Reconfigurar o player",
            description: "Se o login mudou ou a app pediu reset.",
          },
          {
            href: "/refund-policy",
            label: "Política de reembolso",
            description: "Teste 24h e garantia 7 dias.",
          },
          {
            href: "/why-us",
            label: "Sobre o serviço",
            description: "Suporte e compromissos.",
          },
        ]}
      />
    </div>
  );
}
