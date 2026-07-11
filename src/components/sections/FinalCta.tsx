import { motion } from "framer-motion";
import Button from "../ui/Button";
import LightLine from "../ui/LightLine";
import { WhatsAppIcon } from "../ui/icons";
import { WHATSAPP_URL, TRINKS_URL } from "../../lib/constants";
import { fadeUp, viewportOnce } from "../../lib/motion";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-carvao py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/media/barb3.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-[0.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carvao via-carvao/95 to-carvao/70" />
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={fadeUp}
        className="relative mx-auto max-w-xl px-5 text-center sm:px-8"
      >
        <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-0.01em] text-luz sm:text-5xl">
          Seu próximo corte já tem hora marcada?
        </h2>
        <div className="mt-6 flex justify-center">
          <LightLine width={200} delay={0.2} />
        </div>
        <p className="mt-6 text-[1.05rem] text-luz/70">
          Guará II, ao lado do Bio Mundo. Um WhatsApp de distância.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button
            href={WHATSAPP_URL}
            icon={<WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />}
            trackLabel="final_whatsapp"
          >
            Agendar no WhatsApp
          </Button>
          <Button href={TRINKS_URL} variant="ghost" trackLabel="final_trinks">
            Agendar online
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
