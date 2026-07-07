// Objeções reais antecipadas (escopo §6 e §9 — regret aversion / redução de risco).

export type FaqItem = { question: string; answer: string };

export const FAQ: FaqItem[] = [
  {
    question: "Precisa agendar ou atende por ordem de chegada?",
    answer:
      "Recomendamos agendar pelo WhatsApp ou pelo Trinks para garantir seu horário — os horários são limitados por dia. Encaixes também acontecem, dependendo do movimento.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Cartão de crédito, débito, PIX e dinheiro.",
  },
  {
    question: "Atende criança?",
    answer:
      "Sim — temos corte infantil e o combo Pai e Filho, pensado para vocês dois irem juntos.",
  },
  {
    question: "Quanto tempo dura um corte + barba?",
    answer:
      "O combo Cabelo + Barba Comum leva cerca de 50 minutos. Com barboterapia completa, cerca de 1 hora.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer:
      "Fala com a gente na hora — ajustamos ali mesmo. Prezamos por sair satisfeito, não só pronto.",
  },
];
