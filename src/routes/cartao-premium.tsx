import { createFileRoute } from "@tanstack/react-router";
import { CartaoPremium } from "@/templates/CartaoPremium";
import { cartaoPremiumConfig as config } from "@/templates/cartaoPremium.config";
import premiumCss from "@/templates/cartaoPremium.css?url";

export const Route = createFileRoute("/cartao-premium")({
  head: () => ({
    meta: [
      { title: config.seo.title },
      { name: "description", content: config.seo.description },
      { property: "og:title", content: config.seo.title },
      { property: "og:description", content: config.seo.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://allysonsetubal.com/cartao-premium" },
      { property: "og:image", content: config.seo.shareImageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: config.seo.shareImageUrl },
    ],
    links: [
      { rel: "stylesheet", href: premiumCss },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Montserrat:wght@400;500;600&display=swap" },
      { rel: "canonical", href: "https://allysonsetubal.com/cartao-premium" },
      { rel: "icon", href: config.logoUrl, type: "image/svg+xml" },
    ],
  }),
  component: CartaoPremium,
});