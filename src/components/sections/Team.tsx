import { motion } from "framer-motion";
import { TEAM } from "../../data/team";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../../lib/motion";

export default function Team() {
  return (
    <section className="bg-travertino py-20 text-carvao sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-verde-cerrado">
            Quem cuida de você
          </span>
          <h2 className="mx-auto mt-4 max-w-lg font-display text-4xl font-semibold tracking-[-0.01em] sm:text-5xl">
            Um nome, não "nossa equipe"
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mx-auto mt-14 flex max-w-lg flex-col gap-6 sm:flex-row sm:justify-center"
        >
          {TEAM.map((m) => (
            <motion.div
              key={m.name}
              variants={staggerItem}
              className="flex flex-1 items-center gap-5 rounded-2xl bg-luz/60 p-6 shadow-[0_15px_40px_-20px_rgba(26,27,29,0.3)]"
            >
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full
                           bg-gradient-to-br from-verde-cerrado to-verde-claro font-display text-2xl font-semibold text-luz"
              >
                {m.initial}
              </div>
              <div>
                <p className="font-display text-lg font-semibold">{m.name}</p>
                <p className="mt-0.5 text-sm text-carvao/60">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
