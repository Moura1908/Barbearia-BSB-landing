import { motion } from "framer-motion";
import { BUSINESS, MAPS_EMBED_URL, MAPS_LINK_URL } from "../../lib/constants";
import { fadeUp, viewportOnce } from "../../lib/motion";

export default function Location() {
  return (
    <section id="localizacao" className="scroll-mt-20 bg-carvao py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="lg:col-span-5"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
            Onde estamos
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.01em] text-luz sm:text-5xl">
            No Guará, fácil de achar
          </h2>

          <div className="mt-8 space-y-5">
            <div>
              <p className="text-[1.05rem] text-luz/90">{BUSINESS.address}</p>
              <p className="mt-1 text-sm text-fumaca">{BUSINESS.addressRef}</p>
            </div>
            <div className="space-y-1.5">
              {BUSINESS.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 font-mono text-sm">
                  <span className="text-fumaca">{h.days}</span>
                  <span className="text-luz/85">{h.time}</span>
                </div>
              ))}
            </div>
            <a
              href={MAPS_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-couro underline decoration-couro/40 underline-offset-4 transition-colors hover:text-luz"
            >
              Ver rota no Google Maps →
            </a>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="overflow-hidden rounded-3xl border border-luz/10 lg:col-span-7"
        >
          <iframe
            title="Mapa — A Barbearia, Guará II"
            src={MAPS_EMBED_URL}
            className="h-[320px] w-full grayscale-[15%] sm:h-[380px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
