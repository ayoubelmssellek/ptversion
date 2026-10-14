import type { StaticImageData } from "next/image";

import benficaTv from "@/assets/channels/benfica-tv-iptv-portugal.png";
import cmTv from "@/assets/channels/iptv-noticias-portugal.webp";
import cnn from "@/assets/channels/iptv-canais-internacionais.svg";
import cnnPortugal from "@/assets/channels/iptv-portugal-noticias.webp";
import rtp1 from "@/assets/channels/canais-iptv-portugal.jpg";
import rtp2 from "@/assets/channels/iptv-canais-portugal.webp";
import sic from "@/assets/channels/canais-portugueses-iptv.webp";
import sportTv2 from "@/assets/channels/sport-tv-iptv-portugal.jpeg";
import sportTv from "@/assets/channels/iptv-sport-tv-portugal.webp";
import tvi from "@/assets/channels/iptv-portugal-canais-tv.webp";

import appleTvPlus from "@/assets/entertainment-brands/iptv-apple-tv-portugal.jpg";
import dazn from "@/assets/entertainment-brands/iptv-desporto-portugal.webp";
import disneyPlus from "@/assets/entertainment-brands/pack-familia-iptv-portugal.jpg";
import hboMax from "@/assets/entertainment-brands/pack-premium-iptv-portugal.jpg";
import primeVideo from "@/assets/entertainment-brands/assinatura-iptv-portugal.jpg";
import rtpPlay from "@/assets/entertainment-brands/iptv-portugues-streaming.jpg";
import skyshowtime from "@/assets/entertainment-brands/smart-tv-iptv-portugal.jpg";

import avatarTheWayOfWater from "@/assets/movies/melhor-iptv-portugal-vod.jpg";
import theOdesy from "@/assets/movies/filmes-iptv-portugal.jpg";
import deadpoolWolverine from "@/assets/movies/iptv-portugal-filmes-series.jpg";
import dunePartTwo from "@/assets/movies/catalogo-filmes-iptv-portugal.jpg";
import gladiatorIi from "@/assets/movies/iptv-portugal-pro-filmes.jpg";
import insideOut2 from "@/assets/movies/iptv-tuga-filmes.jpg";
import johnWickChapter4 from "@/assets/movies/pack-basico-iptv-filmes.jpg";
import oppenheimer from "@/assets/movies/vod-iptv-portugal.jpg";

import applePay from "@/assets/payments/assinatura-iptv-portugal-pagamento.webp";
import googlePay from "@/assets/payments/pack-trimestral-iptv-pagamento.webp";
import mastercard from "@/assets/payments/iptv-portugal-preco-checkout.webp";
import paypal from "@/assets/payments/buy-iptv-portugal-pagamento.webp";
import visa from "@/assets/payments/comprar-iptv-portugal-pagamento.webp";

import championsLeague from "@/assets/sports-brands/iptv-4k-portugal-desporto.jpg";
import formula1 from "@/assets/sports-brands/iptv-portugal-4k.jpg";
import laLiga from "@/assets/sports-brands/iptv-em-portugal-desporto.jpg";
import ligaPortugalBetclic from "@/assets/sports-brands/liga-portugal-iptv.jpg";
import nba from "@/assets/sports-brands/buy-iptv-portugal-desporto.jpg";
import premierLeague from "@/assets/sports-brands/melhor-iptv-portugal-desporto.jpg";
import ufc from "@/assets/sports-brands/iptv-portugal-pro-desporto.jpg";

import betterCallSaul from "@/assets/tv-shows/smart-tv-iptv-series.jpg";
import breakingBad from "@/assets/tv-shows/iptv-series-portugal.jpg";
import gameOfThrones from "@/assets/tv-shows/catalogo-series-iptv-portugal.jpg";
import houseOfTheDragon from "@/assets/tv-shows/pack-premium-iptv-series.jpg";
import laCasaDePapel from "@/assets/tv-shows/iptv-portugal-entretenimento.jpg";
import strangerThings from "@/assets/tv-shows/series-iptv-portugal.jpg";

export type SeoKeyword = "informational" | "commercial" | "transactional";

export type SeoImage = {
  src: StaticImageData;
  alt: string;
  title: string;
  keyword: SeoKeyword;
  entity: string;
};

export const channelLogos: SeoImage[] = [
  {
    src: rtp1,
    alt: "Canais IPTV Portugal",
    title: "RTP1 Portugal",
    keyword: "informational",
    entity: "RTP1",
  },
  {
    src: rtp2,
    alt: "IPTV canais Portugal",
    title: "RTP2 Portugal",
    keyword: "informational",
    entity: "RTP2",
  },
  {
    src: sic,
    alt: "Canais portugueses IPTV",
    title: "SIC Portugal",
    keyword: "informational",
    entity: "SIC",
  },
  {
    src: tvi,
    alt: "IPTV Portugal canais TV",
    title: "TVI Portugal",
    keyword: "informational",
    entity: "TVI",
  },
  {
    src: cmTv,
    alt: "IPTV notícias Portugal",
    title: "CM TV Portugal",
    keyword: "informational",
    entity: "CM TV",
  },
  {
    src: cnnPortugal,
    alt: "IPTV Portugal notícias",
    title: "CNN Portugal",
    keyword: "informational",
    entity: "CNN Portugal",
  },
  {
    src: cnn,
    alt: "IPTV canais internacionais",
    title: "CNN",
    keyword: "informational",
    entity: "CNN",
  },
  {
    src: sportTv,
    alt: "IPTV Sport TV Portugal",
    title: "Sport TV Portugal",
    keyword: "transactional",
    entity: "Sport TV",
  },
  {
    src: sportTv2,
    alt: "Sport TV IPTV Portugal",
    title: "Sport TV 2 Portugal",
    keyword: "transactional",
    entity: "Sport TV 2",
  },
  {
    src: benficaTv,
    alt: "Benfica TV IPTV Portugal",
    title: "Benfica TV Portugal",
    keyword: "transactional",
    entity: "Benfica TV",
  },
];

export const entertainmentBrands: SeoImage[] = [
  {
    src: primeVideo,
    alt: "Assinatura IPTV Portugal",
    title: "Prime Video Portugal",
    keyword: "commercial",
    entity: "Prime Video",
  },
  {
    src: disneyPlus,
    alt: "Pack família IPTV Portugal",
    title: "Disney Plus Portugal",
    keyword: "commercial",
    entity: "Disney Plus",
  },
  {
    src: hboMax,
    alt: "Pack premium IPTV Portugal",
    title: "HBO Max Portugal",
    keyword: "commercial",
    entity: "HBO Max",
  },
  {
    src: appleTvPlus,
    alt: "IPTV Apple TV Portugal",
    title: "Apple TV Plus Portugal",
    keyword: "commercial",
    entity: "Apple TV+",
  },
  {
    src: skyshowtime,
    alt: "Smart TV IPTV Portugal",
    title: "SkyShowtime Portugal",
    keyword: "commercial",
    entity: "SkyShowtime",
  },
  {
    src: dazn,
    alt: "IPTV desporto Portugal",
    title: "DAZN Portugal",
    keyword: "commercial",
    entity: "DAZN",
  },
  {
    src: rtpPlay,
    alt: "IPTV português streaming",
    title: "RTP Play Portugal",
    keyword: "commercial",
    entity: "RTP Play",
  },
];

export const sportsBrands: SeoImage[] = [
  {
    src: championsLeague,
    alt: "IPTV 4K Portugal desporto",
    title: "UEFA Champions League",
    keyword: "commercial",
    entity: "UEFA Champions League",
  },
  {
    src: ligaPortugalBetclic,
    alt: "Liga Portugal IPTV",
    title: "Liga Portugal Betclic",
    keyword: "commercial",
    entity: "Liga Portugal Betclic",
  },
  {
    src: premierLeague,
    alt: "Melhor IPTV Portugal desporto",
    title: "Premier League",
    keyword: "commercial",
    entity: "Premier League",
  },
  {
    src: laLiga,
    alt: "IPTV em Portugal desporto",
    title: "La Liga",
    keyword: "commercial",
    entity: "La Liga",
  },
  {
    src: formula1,
    alt: "IPTV Portugal 4K",
    title: "Formula 1",
    keyword: "commercial",
    entity: "Formula 1",
  },
  {
    src: ufc,
    alt: "IPTV Portugal Pro desporto",
    title: "UFC",
    keyword: "commercial",
    entity: "UFC",
  },
  {
    src: nba,
    alt: "Comprar IPTV Portugal desporto",
    title: "NBA",
    keyword: "commercial",
    entity: "NBA",
  },
];

const moviePosters: SeoImage[] = [
  {
    src: theOdesy,
    alt: "Filmes IPTV Portugal",
    title: "The Odyssey",
    keyword: "informational",
    entity: "The Odyssey",
  },
  {
    src: oppenheimer,
    alt: "VOD IPTV Portugal",
    title: "Oppenheimer",
    keyword: "informational",
    entity: "Oppenheimer",
  },
  {
    src: dunePartTwo,
    alt: "Catálogo filmes IPTV Portugal",
    title: "Dune Part Two",
    keyword: "informational",
    entity: "Dune Part Two",
  },
  {
    src: deadpoolWolverine,
    alt: "IPTV Portugal filmes e séries",
    title: "Deadpool & Wolverine",
    keyword: "informational",
    entity: "Deadpool & Wolverine",
  },
  {
    src: avatarTheWayOfWater,
    alt: "Melhor IPTV Portugal VOD",
    title: "Avatar The Way of Water",
    keyword: "informational",
    entity: "Avatar The Way of Water",
  },
  {
    src: johnWickChapter4,
    alt: "Pack básico IPTV filmes",
    title: "John Wick Chapter 4",
    keyword: "informational",
    entity: "John Wick Chapter 4",
  },
  {
    src: gladiatorIi,
    alt: "IPTV Portugal Pro filmes",
    title: "Gladiator II",
    keyword: "informational",
    entity: "Gladiator II",
  },
  {
    src: insideOut2,
    alt: "IPTV tuga filmes",
    title: "Inside Out 2",
    keyword: "informational",
    entity: "Inside Out 2",
  },
];

const tvShowPosters: SeoImage[] = [
  {
    src: strangerThings,
    alt: "Séries IPTV Portugal",
    title: "Stranger Things",
    keyword: "informational",
    entity: "Stranger Things",
  },
  {
    src: breakingBad,
    alt: "IPTV séries Portugal",
    title: "Breaking Bad",
    keyword: "informational",
    entity: "Breaking Bad",
  },
  {
    src: gameOfThrones,
    alt: "Catálogo séries IPTV Portugal",
    title: "Game of Thrones",
    keyword: "informational",
    entity: "Game of Thrones",
  },
  {
    src: houseOfTheDragon,
    alt: "Pack premium IPTV séries",
    title: "House of the Dragon",
    keyword: "informational",
    entity: "House of the Dragon",
  },
  {
    src: laCasaDePapel,
    alt: "IPTV Portugal entretenimento",
    title: "La Casa de Papel",
    keyword: "informational",
    entity: "La Casa de Papel",
  },
  {
    src: betterCallSaul,
    alt: "Smart TV IPTV séries",
    title: "Better Call Saul",
    keyword: "informational",
    entity: "Better Call Saul",
  },
];

/** Full VOD strip (movies + series, interleaved for the marquee). */
export const posterImages: SeoImage[] = (() => {
  const mixed: SeoImage[] = [];
  const max = Math.max(moviePosters.length, tvShowPosters.length);
  for (let i = 0; i < max; i += 1) {
    if (moviePosters[i]) mixed.push(moviePosters[i]);
    if (tvShowPosters[i]) mixed.push(tvShowPosters[i]);
  }
  return mixed;
})();

export const featuredSportsImage = sportsBrands[0];

export const paymentMethods: SeoImage[] = [
  {
    src: visa,
    alt: "Comprar IPTV Portugal pagamento",
    title: "Visa",
    keyword: "commercial",
    entity: "Visa",
  },
  {
    src: mastercard,
    alt: "IPTV Portugal preço pagamento",
    title: "Mastercard",
    keyword: "commercial",
    entity: "Mastercard",
  },
  {
    src: paypal,
    alt: "Comprar IPTV Portugal pagamento",
    title: "PayPal",
    keyword: "commercial",
    entity: "PayPal",
  },
  {
    src: applePay,
    alt: "Assinatura IPTV Portugal pagamento",
    title: "Apple Pay",
    keyword: "commercial",
    entity: "Apple Pay",
  },
  {
    src: googlePay,
    alt: "Pack trimestral IPTV pagamento",
    title: "Google Pay",
    keyword: "commercial",
    entity: "Google Pay",
  },
];
