import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  MAIN_CATALOG,
  MODEL_DETAILS,
  NICHE_GROUPS,
  type CatalogCardItem,
} from "@/data/catalog";
import { MarmitaInteractive } from "@/components/MarmitaInteractive";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Template Studio — Meus minisites" },
      { name: "description", content: "14 modelos · Portfólio de referências de minisites organizados por nicho." },
      { property: "og:title", content: "Template Studio — Meus minisites" },
      { property: "og:description", content: "14 modelos · Portfólio de referências de minisites organizados por nicho." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ReferenceImage({ src, alt, hasFallback }: { src: string; alt: string; hasFallback?: boolean }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed && hasFallback) {
    return (
      <span className="ts-fallback">
        Imagem indisponível
        <br />
        Ver referência original
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="ts-original"
      loading="lazy"
      onError={() => {
        if (hasFallback) setFailed(true);
      }}
    />
  );
}

function CatalogCard({ item }: { item: CatalogCardItem }) {
  return (
    <article className="ts-card">
      <a className="ts-thumb-link" href={`#${item.id}`}>
        <div className="ts-mini">
          <ReferenceImage src={item.src} alt={item.alt} hasFallback={item.hasFallback ?? false} />
        </div>
      </a>
      <div className="ts-meta">
        <strong>{item.title}</strong>
        {item.moreHref ? (
          <div className="ts-actions-group">
            <a className="ts-btn" href={`#${item.id}`}>
              Ver modelo ↗
            </a>
            <a className="ts-btn ts-btn-more" href={`#${item.moreHref}`}>
              Ver mais
            </a>
          </div>
        ) : (
          <a className="ts-btn" href={`#${item.id}`}>
            Ver modelo ↗
          </a>
        )}
      </div>
    </article>
  );
}

function readHash(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash.replace(/^#/, "");
}

function Index() {
  const [activeHash, setActiveHash] = useState("");
  const overlayRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sync = () => setActiveHash(readHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const activeNiche = activeHash ? NICHE_GROUPS[activeHash] : undefined;
  const activeModel = activeHash ? MODEL_DETAILS[activeHash] : undefined;
  const isOverlayOpen = Boolean(activeNiche || activeModel);

  useEffect(() => {
    if (!isOverlayOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.scrollTo({ top: 0 });
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOverlayOpen, activeHash]);

  return (
    <>
      <header className="ts-header">TEMPLATE / STUDIO</header>
      <main className="ts-main">
        <small className="ts-eyebrow">BIBLIOTECA DE PROJETOS</small>
        <h1 className="ts-title">
          Meus minisites<span className="ts-title-dot">.</span>
        </h1>
        <p className="ts-subtitle">14 modelos · Portfólio de referências</p>
        <section className="ts-grid" id="catalogo">
          {MAIN_CATALOG.map((item) => (
            <CatalogCard key={item.id} item={item} />
          ))}
        </section>
      </main>

      {activeNiche && (
        <section ref={overlayRef} className="ts-full" id={activeNiche.id}>
          <div className="ts-full-topbar">
            <a className="ts-back" href="#catalogo">
              ← Voltar ao catálogo
            </a>
          </div>
          <h1 className="ts-niche-title">{activeNiche.title}</h1>
          <div className="ts-grid">
            {activeNiche.cards.map((item) => (
              <CatalogCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}

      {activeModel && (
        <section
          ref={overlayRef}
          className={activeModel.interactive ? "ts-full ts-full-interactive" : "ts-full"}
          id={activeModel.id}
        >
          <div className="ts-full-topbar">
            <a className="ts-back" href={`#${activeModel.backTo}`}>
              {activeModel.backLabel}
            </a>
          </div>

          {activeModel.interactive === "marmita" ? (
            <MarmitaInteractive />
          ) : (
            <>
              <div className="ts-full-stage">
                {activeModel.src && (
                  <ReferenceImage
                    src={activeModel.src}
                    alt={activeModel.alt}
                    hasFallback={activeModel.hasFallback ?? false}
                  />
                )}
              </div>
              <p className="ts-note">
                {activeModel.note}
                {activeModel.externalUrl && (
                  <>
                    {" · "}
                    <a
                      className="ts-back"
                      href={activeModel.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir imagem original
                    </a>
                  </>
                )}
              </p>
            </>
          )}
        </section>
      )}
    </>
  );
}
