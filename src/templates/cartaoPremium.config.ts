import portrait from "@/assets/cartao-premium/portrait.webp.asset.json";
import logo from "@/assets/cartao-premium/logo.svg.asset.json";
import share from "@/assets/cartao-premium/share.webp.asset.json";

// EXEMPLOS: substitua os dados abaixo pelos dados reais do cliente.
// A foto é ilustrativa, gerada para este template. O monograma é HD.
export const cartaoPremiumConfig = {
  name: "Helena Duarte",
  profession: "Master Educadora",
  photoUrl: portrait.url,
  photoAlt: "Retrato ilustrativo de Helena Duarte, educadora de beleza",
  logoUrl: logo.url,
  logoAlt: "Monograma HD dourado",
  // EXEMPLO: substitua por 55 + DDD + número, somente dígitos.
  whatsappNumber: "55DDDNUMERO",
  // EXEMPLO: substitua pelo link do endereço real no Google Maps.
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=São+Paulo+Brasil",
  welcome: "Bem-vindo",
  instruction: "Toque no ícone para interagir:",
  buttons: {
    appointments: { label: "Agendamentos", message: "Olá! Gostaria de fazer um agendamento." },
    courses: { label: "Cursos", message: "Olá! Gostaria de saber sobre os cursos." },
    location: { label: "Localização" },
  },
  colors: {
    cream: "#F6EEE8",
    beige: "#EAD9CC",
    goldLight: "#C9A66B",
    goldDark: "#8A6A3B",
    text: "#5A4636",
    buttonSurface: "#FFFCF8",
    iconText: "#FFFFFF",
  },
  seo: {
    title: "Helena Duarte — Cartão Digital Premium",
    description: "Cartão digital de Helena Duarte, Master Educadora. Agendamentos, informações sobre cursos e localização.",
    // A mesma foto do cartão, otimizada no formato de compartilhamento.
    shareImageUrl: `https://allysonsetubal.com${share.url}`,
  },
};

export function whatsappLink(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}