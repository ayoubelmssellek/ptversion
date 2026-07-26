import Link from "next/link";
import { sportAuthorityBlocks, sportContentReviewed } from "@/data/channels-page";
import Reveal from "@/components/channels/Reveal";

export default function ChannelsSportAuthority() {
  return (
    <section className="border-y border-line bg-deep py-20 md:py-28">
      <div className="section-shell">
        <Reveal>
          <p className="label">Desporto · autoridade</p>
          <h2 className="mt-4 max-w-3xl text-[36px] tracking-[-0.9px] text-white md:text-[44px]">
            Desporto no catálogo: Sport TV, Liga e Benfica TV
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.5] text-slate">
            O que encontra no serviço PortugalIPTV — sem listas M3U partilhadas. Para o passo a passo de{" "}
            <em className="text-slate">como ver</em> Sport TV (player, favoritos, rede), use o guia do blog. Catálogo
            revisto em {sportContentReviewed} — atualizar a cada época desportiva.
          </p>
        </Reveal>

        <div className="mt-12 space-y-10">
          {sportAuthorityBlocks.map((block, index) => (
            <Reveal key={block.id} delayMs={(index % 3) * 40}>
              <article id={block.id} className="max-w-3xl scroll-mt-28">
                <h3 className="text-[22px] text-white md:text-[24px]">{block.title}</h3>
                {block.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-3 text-[15px] leading-7 text-slate">
                    {p}
                  </p>
                ))}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap gap-3">
          <Link href="/blog/iptv-sport-tv-portugal" className="btn btn-ghost">
            Como ver Sport TV (guia)
          </Link>
          <Link href="/blog/iptv-liga-portugal-e-benfica-tv" className="btn btn-ghost">
            Liga Portugal e Benfica TV
          </Link>
          <Link href="/subscriptions" className="btn btn-solid" aria-label="Ver planos para desporto">
            Ver planos
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
