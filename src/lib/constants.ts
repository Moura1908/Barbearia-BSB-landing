// Dados reais do negócio (escopo §1). Fonte única de verdade para contato e CTAs.

export const BUSINESS = {
  name: "A Barbearia",
  city: "Guará II · Brasília",
  address: "QE 30, Loja 05, Guará II, Brasília - DF, 71065-180",
  addressRef: "ao lado do Bio Mundo",
  hours: [
    { days: "Seg — Sex", time: "09h — 19h" },
    { days: "Sábado", time: "09h — 18h" },
    { days: "Domingo", time: "Fechado" },
  ],
  rating: { value: "5,0", count: 51 },
} as const;

const WHATSAPP_NUMBER = "5561995774606";
const WHATSAPP_MSG = "Olá! Vim pelo site e quero agendar um horário.";

export function buildWhatsAppUrl(message: string = WHATSAPP_MSG) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl();

// TODO: substituir pelo link exato do Trinks (pendência do escopo §14).
export const TRINKS_URL = "https://www.trinks.com/";

export const INSTAGRAM_URL = "https://instagram.com/abarbeariabsb";

// Embed do Google Maps — endereço confirmado.
export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=QE+30+Loja+05+Guar%C3%A1+II+Bras%C3%ADlia+DF&output=embed";
export const MAPS_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=A+Barbearia+QE+30+Guar%C3%A1+II+Bras%C3%ADlia";
