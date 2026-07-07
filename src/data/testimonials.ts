// Sintetizados a partir dos temas recorrentes em avaliações reais do Google
// (escopo §1 — nota 5,0, 51 avaliações). Textos parafraseados, não citações
// literais. Pendente: nome/foto reais do cliente exigem autorização (escopo §14).

export type Testimonial = {
  quote: string;
  theme: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Recepção atenciosa do começo ao fim — me senti bem-vindo assim que entrei.",
    theme: "Atendimento",
  },
  {
    quote: "O degradê saiu exatamente como eu queria, com muita precisão.",
    theme: "Técnica",
  },
  {
    quote: "Ambiente lindo e confortável, dá vontade de ficar mais tempo.",
    theme: "Ambiente",
  },
  {
    quote: "Detalhe que fez diferença: água, café e um agrado que eu nem esperava.",
    theme: "Cortesias",
  },
];
