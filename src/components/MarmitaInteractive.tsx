import { useEffect, useRef, useState, type FormEvent } from "react";
import { MARMITA_ASSETS } from "@/data/catalog";

const MEALS = [{ name: "Marmita com churrasco — R$ 18,00" }] as const;
const DRINKS = [
  { value: "Refrigerante lata 350 ml", label: "Refrigerante", detail: "350 ml" },
  { value: "Suco 300 ml", label: "Suco", detail: "300 ml" },
  { value: "Água mineral 500 ml", label: "Água mineral", detail: "500 ml" },
  { value: "Sem bebida", label: "Sem bebida", detail: "" },
] as const;

// Insira o número comercial com DDI e DDD, somente dígitos.
const WHATSAPP_NUMBER = "";

function startFireAnimation(canvas: HTMLCanvasElement, hero: boolean): () => void {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const flames = Array.from({ length: hero ? 8 : 15 }, (_, i) => ({
    x: hero ? (i % 2 ? 0.94 : 0.06) : i / 14,
    s: Math.random() * 6.28,
    h: 0.35 + Math.random() * 0.55,
    w: 0.03 + Math.random() * 0.045,
  }));

  let rafId = 0;
  const frame = (ms: number) => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) {
      rafId = requestAnimationFrame(frame);
      return;
    }
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);
    const t = ms / 1000;

    const emberCount = hero ? 42 : 28;
    for (let i = 0; i < emberCount; i++) {
      const seed = i * 1.61803398875;
      const life = 2.5 + (i % 7) * 0.31;
      const age = ((t + i * 0.713) % life) / life;
      const origin = hero ? (i % 2 ? 0.95 : 0.05) : ((i * 37) % 101) / 100;
      const x = w * (origin + Math.sin(seed + age * 4) * 0.065 * age);
      const y = h * (0.99 - age * (hero ? 0.65 : 1.05));
      const r = (0.65 + (i % 4) * 0.42) * (1 - age * 0.65);
      const a = Math.sin(Math.PI * age) * (0.48 + 0.4 * Math.sin(t * 5 + seed) ** 2);

      ctx.save();
      ctx.globalAlpha = a;
      ctx.shadowBlur = 7;
      ctx.shadowColor = "#ff6500";
      ctx.fillStyle = i % 3 ? "#ff9d32" : "#ffe1a1";
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const f of flames) {
      const base = hero ? h * 0.99 : h;
      const len = h * f.h * (hero ? 0.27 : 1) * (0.8 + 0.2 * Math.sin(t * 2 + f.s));
      const x = w * f.x;
      const spread = w * f.w;
      const bend = Math.sin(t * 2.2 + f.s) * spread * 1.9;
      const g = ctx.createLinearGradient(0, base, 0, base - len);
      g.addColorStop(0, "rgba(255,94,0,0.23)");
      g.addColorStop(0.32, "rgba(255,171,33,0.29)");
      g.addColorStop(0.7, "rgba(255,210,70,0.13)");
      g.addColorStop(1, "rgba(255,100,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - spread, base);
      ctx.bezierCurveTo(x - spread * 2, base - len * 0.35, x + bend + spread, base - len * 0.65, x + bend, base - len);
      ctx.bezierCurveTo(x + bend - spread * 0.2, base - len * 0.55, x + spread * 2, base - len * 0.3, x + spread, base);
      ctx.fill();
    }

    rafId = requestAnimationFrame(frame);
  };

  rafId = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(rafId);
}

export function MarmitaInteractive() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const heroFireRef = useRef<HTMLCanvasElement>(null);
  const footerFireRef = useRef<HTMLCanvasElement>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [drinksOpen, setDrinksOpen] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<string>(MEALS[0].name);
  const [selectedDrink, setSelectedDrink] = useState<string>("Sem bebida");

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    if (heroFireRef.current) cleanups.push(startFireAnimation(heroFireRef.current, true));
    if (footerFireRef.current) cleanups.push(startFireAnimation(footerFireRef.current, false));
    return () => {
      cleanups.forEach((fn) => fn());
      if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!drinksOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrinksOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drinksOpen]);

  const goToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || !el.clientWidth) return;
    setActiveSlide(Math.round(el.scrollLeft / el.clientWidth));
  };

  const handleNext = () => {
    const el = carouselRef.current;
    const current = el && el.clientWidth ? Math.round(el.scrollLeft / el.clientWidth) : 0;
    if (current + 1 < MEALS.length) {
      goToSlide(current + 1);
    } else {
      setNotice("Mais opções de marmitas em breve.");
      if (noticeTimerRef.current !== null) window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = window.setTimeout(() => setNotice(null), 1800);
    }
  };

  const handleOpenOrder = () => {
    const el = carouselRef.current;
    const idx = el && el.clientWidth ? Math.round(el.scrollLeft / el.clientWidth) : 0;
    const meal = MEALS[idx] ?? MEALS[0];
    setSelectedMeal(meal.name);
    setSelectedDrink("Sem bebida");
    setDrinksOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message =
      "Olá! Gostaria de fazer um pedido.\n" +
      `Marmita: ${selectedMeal}\n` +
      `Bebida: ${selectedDrink}\n` +
      "Podem confirmar o valor e a disponibilidade?";
    if (!WHATSAPP_NUMBER) {
      window.alert(`WhatsApp comercial ainda não configurado. Pedido de demonstração:\n${message}`);
      return;
    }
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="marmita-shell">
      <div className="marmita-main">
        <div className="marmita-carousel" id="carousel" ref={carouselRef} onScroll={handleCarouselScroll}>
          <section className="marmita-slide">
            <img src={MARMITA_ASSETS.heroPrato} alt="Marmita com churrasco, sextas e sábados, R$ 18,00" />
            <canvas ref={heroFireRef} className="marmita-hero-fire" aria-hidden="true" />
            <button type="button" className="marmita-next" aria-label="Ver mais comidas" onClick={handleNext}>
              ›
            </button>
          </section>
        </div>

        <div className="marmita-navigation">
          ARRASTE PARA O LADO
          <div className="marmita-dots">
            {MEALS.map((meal, i) => (
              <button
                key={meal.name}
                type="button"
                className={i === activeSlide ? "marmita-dot active" : "marmita-dot"}
                aria-label="Primeiro prato"
                onClick={() => goToSlide(i)}
              />
            ))}
          </div>
        </div>

        <section className="marmita-footer">
          <canvas ref={footerFireRef} className="marmita-fire" aria-hidden="true" />
          <button type="button" className="marmita-order" id="order" onClick={handleOpenOrder}>
            <img src={MARMITA_ASSETS.btnPedidos} alt="Pedidos aqui" />
          </button>
          <img src={MARMITA_ASSETS.footerEndereco} alt="Rua Alegre, 123 - Cidade Brasileira" />
        </section>
      </div>

      {drinksOpen && (
        <div
          className="marmita-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drink-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrinksOpen(false);
          }}
        >
          <div className="marmita-dialog">
            <button
              className="marmita-modal-close"
              type="button"
              aria-label="Fechar"
              onClick={() => setDrinksOpen(false)}
            >
              ×
            </button>
            <div className="marmita-dialog-kicker">COMPLETE SEU PEDIDO</div>
            <h2 id="drink-title">Vai uma bebida?</h2>
            <p className="marmita-selected">Seu prato: {selectedMeal}</p>
            <p>Escolha uma bebida ou continue sem bebida.</p>
            <form onSubmit={handleSubmit}>
              {DRINKS.map((drink) => (
                <label key={drink.value} className="marmita-drink">
                  <input
                    type="radio"
                    name="drink"
                    value={drink.value}
                    checked={selectedDrink === drink.value}
                    onChange={() => setSelectedDrink(drink.value)}
                  />
                  <span>{drink.label}</span>
                  {drink.detail && <small>{drink.detail}</small>}
                </label>
              ))}
              <button className="marmita-finish" type="submit">
                Finalizar pelo WhatsApp ↗
              </button>
              <button className="marmita-dialog-back" type="button" onClick={() => setDrinksOpen(false)}>
                Voltar ao cardápio
              </button>
              <p className="marmita-demo">
                Menu demonstrativo de bebidas. Preços e disponibilidade a confirmar. WhatsApp de destino ainda não configurado.
              </p>
            </form>
          </div>
        </div>
      )}

      {notice && (
        <div className="marmita-notice" role="status">
          {notice}
        </div>
      )}
    </div>
  );
}