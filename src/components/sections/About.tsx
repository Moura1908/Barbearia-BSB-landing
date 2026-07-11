import { motion } from "framer-motion";
import SkylineDivider from "../layout/SkylineDivider";
import { fadeUp, viewportOnce } from "../../lib/motion";

const PILLARS = [
  {
    label: "Técnica",
    text: "Corte com precisão, referência no bairro — nota 5,0 não é acaso.",
  },
  {
    label: "Experiência",
    text: "Recepção atenciosa, cortesias de verdade, ambiente cuidado até no detalhe.",
  },
  {
    label: "Conveniência",
    text: "No Guará, perto de você, com resposta rápida no WhatsApp.",
  },
];

export default function About() {
  return (
    <section className="scroll-mt-20 bg-travertino py-20 text-carvao sm:py-28" id="sobre">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Texto */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="lg:col-span-6"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-verde-cerrado">
            Sobre a barbearia
          </span>
          <h2 className="mt-4 max-w-md font-display text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-[2.75rem]">
            Não é só corte. É um ritual de cuidado.
          </h2>
          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-carvao/70">
            Num ambiente que parece caro porque é bem cuidado — no Guará II,
            perto de você. Chega tenso do dia corrido, sai com a cabeça no
            lugar e o visual renovado.
          </p>

          <div className="mt-10 space-y-6">
            {PILLARS.map((p) => (
              <div key={p.label} className="flex gap-4">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-couro" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-semibold text-verde-cerrado">
                    {p.label}
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-carvao/65">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fotos reais do ambiente */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative lg:col-span-6"
        >
          <div className="relative ml-auto w-[85%] overflow-hidden rounded-[2.5rem] shadow-[0_25px_60px_-20px_rgba(26,27,29,0.35)]">
            <img
              src="/media/barb1.webp"
              alt="Bancada da barbearia com espelhos ilustrados com o skyline de Brasília"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute -bottom-8 -left-2 w-[55%] overflow-hidden rounded-[2rem] border-4 border-travertino shadow-[0_20px_50px_-15px_rgba(26,27,29,0.4)]">
            <img
              src="/media/barb2.webp"
              alt="Espelho em formato de cápsula sobre bancada de mármore"
              className="aspect-square w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>

      <SkylineDivider tone="on-light" className="mt-24" />
    </section>
  );
}
