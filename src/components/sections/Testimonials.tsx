import { motion } from "framer-motion";
import { TESTIMONIALS } from "../../data/testimonials";
import { StarIcon } from "../ui/icons";
import { BUSINESS } from "../../lib/constants";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../../lib/motion";

export default function Testimonials() {
  return (
    <section className="bg-carvao py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
            Quem já passou por aqui
          </span>
          <h2 className="mx-auto mt-4 flex max-w-lg flex-wrap items-center justify-center gap-2 font-display text-4xl font-semibold tracking-[-0.01em] text-luz sm:text-5xl">
            {BUSINESS.rating.value}
            <span className="flex text-couro">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-7 w-7 sm:h-8 sm:w-8" />
              ))}
            </span>
          </h2>
          <p className="mt-2 text-sm text-luz/60">
            {BUSINESS.rating.count} avaliações no Google
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {TESTIMONIALS.map((t) => (
            <motion.blockquote
              key={t.theme}
              variants={staggerItem}
              className="rounded-2xl border border-luz/8 bg-grafite/40 p-6"
            >
              <span className="flex text-couro">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-3.5 w-3.5" />
                ))}
              </span>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-luz/85">
                "{t.quote}"
              </p>
              <footer className="mt-4 font-mono text-xs uppercase tracking-[0.15em] text-fumaca">
                {t.theme} · Avaliação no Google
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
