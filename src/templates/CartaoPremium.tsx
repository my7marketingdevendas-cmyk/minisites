import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cartaoPremiumConfig as config, whatsappLink } from "./cartaoPremium.config";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.8a8.5 8.5 0 1 1 16.2-4Z" />
      <path d="M8.3 7.5c-.5.2-.8 1-.6 1.8.7 2.9 2.8 5 5.8 6 .7.2 1.7-.3 1.9-.8l.3-1-2.3-1.2-.8 1c-1.6-.7-2.5-1.6-3.2-3.2l.8-.8-1-2Z" fill="currentColor" strokeWidth=".5" />
    </svg>
  );
}

export function CartaoPremium() {
  // CSS variables are the isolated theme; changing the configuration recolors this page only.
  const theme = {
    "--premium-cream": config.colors.cream,
    "--premium-beige": config.colors.beige,
    "--premium-gold-light": config.colors.goldLight,
    "--premium-gold-dark": config.colors.goldDark,
    "--premium-text": config.colors.text,
    "--premium-button-surface": config.colors.buttonSurface,
    "--premium-icon-text": config.colors.iconText,
  } as CSSProperties;
  const actions = [
    { label: config.buttons.appointments.label, href: whatsappLink(config.whatsappNumber, config.buttons.appointments.message), icon: <WhatsAppIcon />, aria: "Agendar pelo WhatsApp (abre em nova aba)" },
    { label: config.buttons.courses.label, href: whatsappLink(config.whatsappNumber, config.buttons.courses.message), icon: <WhatsAppIcon />, aria: "Consultar cursos pelo WhatsApp (abre em nova aba)" },
    { label: config.buttons.location.label, href: config.googleMapsUrl, icon: <MapPin aria-hidden="true" />, aria: "Ver localização no Google Maps (abre em nova aba)" },
  ];

  return (
    <main className="premium-page" style={theme}>
      <article className="premium-card" aria-label={`Cartão digital de ${config.name}`}>
        <img className="premium-watermark" src={config.photoUrl} alt="" aria-hidden="true" loading="lazy" width="864" height="1080" />
        <img className="premium-photo" src={config.photoUrl} alt={config.photoAlt} fetchPriority="high" width="864" height="1080" />
        <header className="premium-identity">
          <img className="premium-logo" src={config.logoUrl} alt={config.logoAlt} loading="lazy" width="80" height="80" />
          <h1 className="premium-name">{config.name}</h1>
          <p className="premium-profession">{config.profession}</p>
        </header>
        <div className="premium-welcome">
          <h2>{config.welcome}</h2>
          <p>{config.instruction}</p>
        </div>
        <nav className="premium-actions" aria-label="Contatos e localização">
          {actions.map((action) => (
            <Button key={action.label} asChild variant="ghost" className="premium-action">
              <a href={action.href} target="_blank" rel="noopener noreferrer" aria-label={action.aria}>
                <span className="premium-icon">{action.icon}</span>
                <span>{action.label}</span>
              </a>
            </Button>
          ))}
        </nav>
      </article>
    </main>
  );
}