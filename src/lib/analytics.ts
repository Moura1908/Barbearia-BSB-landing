// GA4 — carregado apenas se VITE_GA_MEASUREMENT_ID estiver configurado
// (Vercel → Project Settings → Environment Variables). Sem ID, não faz nada.

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

export function initAnalytics() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }
  gtag("js", new Date());
  gtag("config", id);
}

export function trackCtaClick(label: string) {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (!id || !window.dataLayer) return;
  window.dataLayer.push({ event: "cta_click", cta_label: label });
}

// Evento local (independente do GA4) que dispara o toast "Abrindo o WhatsApp..."
// — ver WhatsAppToast.tsx. Como os links usam target="_blank", a página de
// origem não dá nenhum sinal de que o clique funcionou; isso cobre a lacuna.
export const WHATSAPP_OPEN_EVENT = "whatsapp-cta-click";

export function notifyWhatsAppOpening() {
  window.dispatchEvent(new Event(WHATSAPP_OPEN_EVENT));
}
