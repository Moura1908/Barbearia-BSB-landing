import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ } from "../../data/faq";
import { fadeUp, viewportOnce } from "../../lib/motion";

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
    >
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-travertino py-20 text-carvao sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-verde-cerrado">
            Perguntas frequentes
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.01em] sm:text-5xl">
            Antes de agendar
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mt-12 divide-y divide-carvao/10 border-y border-carvao/10"
        >
          {FAQ.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.question}>
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-lg font-medium">{item.question}</span>
                  <PlusIcon open={open} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-5 text-[0.98rem] leading-relaxed text-carvao/65">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
