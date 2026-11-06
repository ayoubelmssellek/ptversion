import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/content";
import { packList } from "@/data/packs";
import TrialCopy from "@/components/TrialCopy";
import { buildContactWhatsAppUrl } from "@/lib/whatsapp";
import brandLogo from "@/assets/brand/portugal-iptv-logo-navbar.jpeg";

function footerPackLabel(pack: (typeof packList)[number]): string {
  const price = pack.getPrice();
  const period =
    pack.slug === "trimestral"
      ? "/3 meses"
      : "/ano";
  return `${pack.name} · €${price}${period}`;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const wa = buildContactWhatsAppUrl();

  return (
    <footer className="mt-auto border-t border-line bg-deep">
      <div className="pt-flag-rail" aria-hidden="true" />
      <div className="section-shell grid gap-12 py-16 md:grid-cols-4 md:gap-8">
        <div className="md:col-span-1">
          <Link href="/" className="inline-flex shrink-0" aria-label="PortugalIPTV — início">
            <Image
              src={brandLogo}
              alt="Portugal IPTV — logo IPTV Portugal"
              title="Portugal IPTV"
              height={44}
              width={109}
              className="h-11 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-[13px] leading-[1.4] tracking-[-0.16px] text-slate">
            Serviço IPTV para Portugal — canais PT, desporto e VOD, com instalação guiada e suporte contínuo.
          </p>
        </div>

        <div>
          <p className="label mb-4">Explorar</p>
          <ul className="space-y-3 text-[14px] text-footer">
            <li>
              <Link href="/" className="hover:text-white">
                Início
              </Link>
            </li>
            <li>
              <Link href="/o-que-e-iptv" className="hover:text-white">
                O que é IPTV
              </Link>
            </li>
            <li>
              <Link href="/canais" className="hover:text-white">
                Canais
              </Link>
            </li>
            <li>
              <Link href="/aplicacoes" className="hover:text-white">
                Aplicações
              </Link>
            </li>
            <li>
              <Link href="/precos" className="hover:text-white">
                Preços
              </Link>
            </li>
            <li>
              <Link href="/perguntas-frequentes" className="hover:text-white">
                Perguntas frequentes
              </Link>
            </li>
            <li>
              <Link href="/avaliacoes" className="hover:text-white">
                Avaliações
              </Link>
            </li>
            <li>
              <Link href="/sobre-nos" className="hover:text-white">
                Sobre nós
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Artigos
              </Link>
            </li>
            <li>
              <Link href="/revendedores" className="hover:text-white">
                Revendedores
              </Link>
            </li>
            <li>
              <Link href="/iptv-portugal-whatsapp" className="hover:text-white">
                WhatsApp IPTV Portugal
              </Link>
            </li>
            <li>
              <Link href="/conversor-m3u-xtream" className="hover:text-white">
                Conversor M3U ↔ Xtream
              </Link>
            </li>
            <li>
              <Link href="/verificador-conta-iptv" className="hover:text-white">
                Verificador de conta
              </Link>
            </li>
            <li>
              <Link href="/atualizar-lista-m3u" className="hover:text-white">
                Atualizar lista M3U
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="label mb-4">Planos</p>
          <ul className="space-y-3 text-[14px] text-footer">
            <li>
              <Link href="/precos" className="hover:text-white">
                Planos e preços
              </Link>
            </li>
            {packList.map((pack) => (
              <li key={pack.path}>
                <Link href={pack.path} className="hover:text-white">
                  {footerPackLabel(pack)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/renovar" className="hover:text-white">
                Renovar
              </Link>
            </li>
            <li>
              <Link href="/guias-instalacao" className="hover:text-white">
                Guias de instalação
              </Link>
            </li>
          </ul>
          <p className="label mb-4 mt-10">Legal</p>
          <ul className="space-y-3 text-[14px] text-footer">
            <li>
              <Link href="/politica-de-privacidade" className="hover:text-white">
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link href="/termos" className="hover:text-white">
                Termos
              </Link>
            </li>
            <li>
              <Link href="/politica-de-reembolso" className="hover:text-white">
                Reembolsos
              </Link>
            </li>
            <li>
              <Link href="/politica-dmca" className="hover:text-white">
                DMCA
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="label mb-4">Contacto</p>
          <ul className="space-y-3 text-[14px] text-footer">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp (chat direto)
              </a>
            </li>
            <li>
              <Link href="/iptv-portugal-whatsapp" className="hover:text-white">
                Guia WhatsApp PortugalIPTV
              </Link>
            </li>
            <li>
              <Link href="/sobre-nos" className="hover:text-white">
                Quem somos e como ajudamos
              </Link>
            </li>
          </ul>
          <Link href="/precos" className="btn btn-ghost mt-6" aria-label="Ver planos PortugalIPTV">
            Ver planos
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="section-shell flex flex-col gap-2 py-5 text-[13px] text-footer sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p>
            <TrialCopy fallback="Ativação após pagamento · garantia 7 dias · suporte em português">
              Ativação após pagamento · garantia 7 dias · teste 24 horas sob pedido
            </TrialCopy>
          </p>
        </div>
      </div>
    </footer>
  );
}
