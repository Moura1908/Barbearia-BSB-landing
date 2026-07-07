import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../../lib/motion";

const TILES = [
  {
    src: "/media/corte.webp",
    alt: "Fade masculino finalizado, luz quente",
    span: "row-span-2",
    ratio: "aspect-[3/4] md:aspect-auto md:h-full",
  },
  {
    src: "/media/barb4.webp",
    alt: "Lounge da barbearia com poltronas de couro",
    span: "",
    ratio: "aspect-square",
  },
  {
    src: "/media/barb2.webp",
    alt: "Espelho cápsula sobre bancada de mármore",
    span: "",
    ratio: "aspect-square",
  },
  {
    src: "/media/barb5.webp",
    alt: "Vista ampla do salão",
    span: "col-span-2",
    ratio: "aspect-[21/9]",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="scroll-mt-20 bg-carvao pb-20 pt-4 sm:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="max-w-lg"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
            Galeria
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.01em] text-luz sm:text-5xl">
            O resultado, no ambiente onde acontece
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[1fr] md:grid-rows-2"
        >
          {TILES.map((t) => (
            <motion.div
              key={t.src}
              variants={staggerItem}
              className={`overflow-hidden rounded-2xl ${t.span} ${t.ratio}`}
            >
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
