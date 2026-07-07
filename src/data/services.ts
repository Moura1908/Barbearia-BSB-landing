// Catálogo real do Trinks (escopo §1.1). Preços e durações verificados.

export type Service = {
  name: string;
  duration: string;
  price: string;
  note?: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  services: Service[];
};

export const CATEGORIES: ServiceCategory[] = [
  {
    id: "cabelo",
    label: "Cabelo",
    services: [
      { name: "Corte Masculino (tesoura)", duration: "30 min", price: "R$ 70" },
      { name: "Cabelo Infantil", duration: "30 min", price: "R$ 80" },
      { name: "Hidratação", duration: "30 min", price: "R$ 70" },
      { name: "Pezinho", duration: "10 min", price: "R$ 30" },
      { name: "Relaxamento Capilar", duration: "20 min", price: "R$ 60" },
      { name: "Selagem Capilar", duration: "45 min", price: "a partir de R$ 140" },
      { name: "Platinado / Luzes", duration: "3 h", price: "a partir de R$ 220" },
    ],
  },
  {
    id: "barba",
    label: "Barba e Bigode",
    services: [
      { name: "Barba Comum", duration: "30 min", price: "R$ 50" },
      { name: "Barboterapia", duration: "40 min", price: "R$ 70" },
      { name: "Barboterapia + Pezinho", duration: "45 min", price: "R$ 100" },
      {
        name: "Barba + Pezinho + Sobrancelha",
        duration: "45 min",
        price: "R$ 100",
        note: "economize R$ 20",
      },
      {
        name: "Barboterapia + Pezinho + Sobrancelha",
        duration: "50 min",
        price: "R$ 120",
        note: "economize R$ 20",
      },
    ],
  },
  {
    id: "combos",
    label: "Combos",
    services: [
      { name: "Cabelo + Barba Comum", duration: "50 min", price: "R$ 120" },
      { name: "Cabelo + Barboterapia", duration: "1 h", price: "R$ 140" },
      { name: "Cabelo, Barba e Sobrancelhas", duration: "1 h", price: "R$ 160" },
      {
        name: "Cabelo, Barboterapia e Sobrancelhas",
        duration: "1 h 10 min",
        price: "R$ 180",
        note: "o mais completo",
      },
      { name: "Corte Pai e Filho (Infantil)", duration: "1 h", price: "R$ 140" },
    ],
  },
  {
    id: "estetica",
    label: "Estética Facial e Sobrancelha",
    services: [
      { name: "Limpeza de Pele", duration: "30 min", price: "R$ 70" },
      { name: "Sobrancelha (corte e design)", duration: "10 min", price: "R$ 40" },
    ],
  },
];

// Combo âncora — define o teto de valor antes do corte avulso (escopo §1.1 e §6).
export const ANCHOR_SERVICE: Service & { category: string } = {
  category: "Combo mais completo",
  name: "Cabelo, Barboterapia e Sobrancelhas",
  duration: "1 h 10 min",
  price: "R$ 180",
};
