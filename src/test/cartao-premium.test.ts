import { describe, expect, it } from "vitest";
import { cartaoPremiumConfig as config, whatsappLink } from "@/templates/cartaoPremium.config";

describe("Cartão Premium contact destinations", () => {
  it("sends the requested appointment message to the configured number", () => {
    const url = new URL(whatsappLink("5511999999999", config.buttons.appointments.message));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/5511999999999");
    expect(url.searchParams.get("text")).toBe("Olá! Gostaria de fazer um agendamento.");
  });
  it("sends the requested course message", () => {
    const url = new URL(whatsappLink("5511999999999", config.buttons.courses.message));
    expect(url.searchParams.get("text")).toBe("Olá! Gostaria de saber sobre os cursos.");
  });
  it("uses a Google Maps location destination", () => {
    const url = new URL(config.googleMapsUrl);
    expect(url.hostname).toBe("www.google.com");
    expect(url.pathname).toBe("/maps/search/");
    expect(url.searchParams.get("query")).toBe("São Paulo Brasil");
  });
});