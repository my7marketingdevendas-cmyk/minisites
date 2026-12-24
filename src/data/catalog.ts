import esteticaMilena from "@/assets/templates/00-estetica-milena.jpg.asset.json";
import marketingDigital from "@/assets/templates/01-marketing-digital.jpg.asset.json";
import fotografia01 from "@/assets/templates/02-fotografia-01.jpg.asset.json";
import barbearia from "@/assets/templates/03-barbearia.jpg.asset.json";
import pessoal from "@/assets/templates/04-pessoal.jpg.asset.json";
import marmitas01 from "@/assets/templates/05-marmitas-01.jpg.asset.json";
import lanches from "@/assets/templates/06-lanches.jpg.asset.json";
import fotografia02 from "@/assets/templates/07-fotografia-02.jpg.asset.json";
import fotografia03 from "@/assets/templates/08-fotografia-03.jpg.asset.json";
import marmitas02 from "@/assets/templates/09-marmitas-02.jpg.asset.json";
import marmitas03Thumb from "@/assets/templates/10-marmitas-03-thumb.jpg.asset.json";
import marmitaHeroPrato from "@/assets/templates/11-marmita-hero-prato.jpg.asset.json";
import marmitaBtnPedidos from "@/assets/templates/12-marmita-btn-pedidos.jpg.asset.json";
import marmitaFooterEndereco from "@/assets/templates/13-marmita-footer-endereco.jpg.asset.json";

export interface CatalogCardItem {
  id: string;
  title: string;
  alt: string;
  src: string;
  hasFallback?: boolean;
  moreHref?: string;
}

export interface ModelDetail {
  id: string;
  alt: string;
  src?: string;
  backTo: string;
  backLabel: string;
  note: string;
  externalUrl?: string;
  hasFallback?: boolean;
  interactive?: "marmita";
}

export interface NicheGroup {
  id: string;
  title: string;
  cards: CatalogCardItem[];
}

const REF_01_URL = "https://i.pinimg.com/736x/a0/0a/fa/a00afab054e04faeda35c22c15f38bb8.jpg";
const REF_02_URL = "https://i.pinimg.com/736x/ef/cf/63/efcf63f40dbacf41fb4de6bfaaaa44cb.jpg";
const NUTRI_URL = "https://i.pinimg.com/736x/95/0a/21/950a210963c925321ee237911b391482.jpg";

export const MARMITA_ASSETS = {
  heroPrato: marmitaHeroPrato.url,
  btnPedidos: marmitaBtnPedidos.url,
  footerEndereco: marmitaFooterEndereco.url,
};

export const MAIN_CATALOG: CatalogCardItem[] = [
  { id: "estetica", title: "Estética", alt: "Print original de Milena Moraes Estética", src: esteticaMilena.url },
  { id: "modelo-1", title: "Referência 01", alt: "Referência 01", src: REF_01_URL, hasFallback: true },
  { id: "modelo-2", title: "Referência 02", alt: "Referência 02", src: REF_02_URL, hasFallback: true },
  { id: "modelo-3", title: "Marketing digital e vendas", alt: "Marketing digital e vendas", src: marketingDigital.url },
  { id: "modelo-4", title: "Nutricionista", alt: "Nutricionista", src: NUTRI_URL, hasFallback: true },
  { id: "modelo-5", title: "Fotografia", alt: "Fotografia — modelo 1", src: fotografia01.url, moreHref: "nicho-fotografia" },
  { id: "modelo-6", title: "Barbearia", alt: "Barbearia", src: barbearia.url },
  { id: "modelo-9", title: "Pessoal", alt: "Pessoal", src: pessoal.url },
  { id: "cardapio-6", title: "Cardápio de Marmitas", alt: "Cardápio de Marmitas", src: marmitas01.url, moreHref: "nicho-marmitas" },
  { id: "cardapio-8", title: "Cardápio de Lanches", alt: "Cardápio de Lanches", src: lanches.url },
];

export const NICHE_GROUPS: Record<string, NicheGroup> = {
  "nicho-fotografia": {
    id: "nicho-fotografia",
    title: "Fotografia",
    cards: [
      { id: "modelo-5", title: "Modelo 01", alt: "Fotografia — modelo 1", src: fotografia01.url, moreHref: "nicho-fotografia" },
      { id: "modelo-7", title: "Modelo 02", alt: "Fotografia — modelo 2", src: fotografia02.url },
      { id: "modelo-8", title: "Modelo 03", alt: "Fotografia — modelo 3", src: fotografia03.url },
    ],
  },
  "nicho-marmitas": {
    id: "nicho-marmitas",
    title: "Cardápio de Marmitas",
    cards: [
      { id: "cardapio-6", title: "Modelo 01", alt: "Modelo 01", src: marmitas01.url },
      { id: "cardapio-7", title: "Modelo 02", alt: "Modelo 02", src: marmitas02.url },
      { id: "cardapio-9", title: "Modelo 03 · Interativo", alt: "Modelo 03", src: marmitas03Thumb.url },
    ],
  },
};

export const MODEL_DETAILS: Record<string, ModelDetail> = {
  estetica: { id: "estetica", alt: "Print original de Milena Moraes Estética", src: esteticaMilena.url, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual original" },
  "modelo-1": { id: "modelo-1", alt: "Referência 01", src: REF_01_URL, externalUrl: REF_01_URL, hasFallback: true, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "modelo-2": { id: "modelo-2", alt: "Referência 02", src: REF_02_URL, externalUrl: REF_02_URL, hasFallback: true, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "modelo-3": { id: "modelo-3", alt: "Marketing digital e vendas", src: marketingDigital.url, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "modelo-4": { id: "modelo-4", alt: "Nutricionista", src: NUTRI_URL, externalUrl: NUTRI_URL, hasFallback: true, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "modelo-5": { id: "modelo-5", alt: "Fotografia — modelo 1", src: fotografia01.url, backTo: "nicho-fotografia", backLabel: "← Voltar aos modelos", note: "Referência visual" },
  "modelo-6": { id: "modelo-6", alt: "Barbearia", src: barbearia.url, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "modelo-7": { id: "modelo-7", alt: "Fotografia — modelo 2", src: fotografia02.url, backTo: "nicho-fotografia", backLabel: "← Voltar aos modelos", note: "Referência visual" },
  "modelo-8": { id: "modelo-8", alt: "Fotografia — modelo 3", src: fotografia03.url, backTo: "nicho-fotografia", backLabel: "← Voltar aos modelos", note: "Referência visual" },
  "modelo-9": { id: "modelo-9", alt: "Pessoal", src: pessoal.url, backTo: "catalogo", backLabel: "← Voltar ao catálogo", note: "Referência visual" },
  "cardapio-6": { id: "cardapio-6", alt: "Cardápio de Marmitas", src: marmitas01.url, backTo: "nicho-marmitas", backLabel: "← Voltar", note: "Referência visual" },
  "cardapio-7": { id: "cardapio-7", alt: "Cardápio de Marmitas", src: marmitas02.url, backTo: "nicho-marmitas", backLabel: "← Voltar", note: "Referência visual" },
  "cardapio-8": { id: "cardapio-8", alt: "Cardápio de Lanches", src: lanches.url, backTo: "catalogo", backLabel: "← Voltar", note: "Referência visual" },
  "cardapio-9": { id: "cardapio-9", alt: "Cardápio de Marmitas — Modelo 3", backTo: "nicho-marmitas", backLabel: "← Voltar aos modelos", note: "", interactive: "marmita" },
};