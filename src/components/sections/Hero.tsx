import { motion, type Variants } from "framer-motion";
import Button from "../ui/Button";
import LightLine from "../ui/LightLine";
import { WhatsAppIcon, StarIcon } from "../ui/icons";
import { WHATSAPP_URL, TRINKS_URL, BUSINESS } from "../../lib/constants";

// Referências estáveis fora do componente — reduced-motion é tratado
// globalmente via @media (prefers-reduced-motion) em index.css.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden bg-carvao"
    >
      {/* Fundo cinematográfico (corredor de LEDs do salão) */}
      <div className="absolute inset-0">
        <img
          src="/media/hero.webp"
          srcSet="/media/hero-780.webp 780w, /media/hero.webp 1170w"
          sizes="100vw"
          alt=""
          className="h-full w-full object-cover object-center opacity-40"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carvao via-carvao/85 to-carvao/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-carvao via-transparent to-carvao/60" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10
                   px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24"
      >
        {/* Coluna de texto */}
        <div className="lg:col-span-7">
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
              {BUSINESS.city}
            </span>
            <LightLine width={90} delay={0.6} className="hidden sm:block" />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-5 max-w-xl font-display text-[2.6rem] font-semibold leading-[1.04]
                       tracking-[-0.01em] text-luz sm:text-6xl"
          >
            Seu corte, sem
            <br className="hidden sm:block" /> pressa de fazer{" "}
            <span className="italic text-travertino">rápido</span>.
          </motion.h1>

          <motion.div variants={item} className="mt-6">
            <LightLine width={260} delay={0.5} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-luz/70"
          >
            No Guará, o cuidado de uma barbearia grande — ambiente que parece caro
            porque é bem cuidado, a um WhatsApp de distância.
          </motion.p>

          {/* Selo de prova social */}
          <motion.div
            variants={item}
            className="mt-7 inline-flex items-center gap-2.5 rounded-capsule border border-luz/12
                       bg-luz/[0.03] py-2 pl-3 pr-4"
          >
            <span className="flex text-couro">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-3.5 w-3.5" />
              ))}
            </span>
            <span className="text-sm text-luz/85">
              <strong className="font-semibold text-luz">{BUSINESS.rating.value}</strong> ·{" "}
              {BUSINESS.rating.count} avaliações no Google
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              href={WHATSAPP_URL}
              icon={<WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />}
              trackLabel="hero_whatsapp"
            >
              Agendar no WhatsApp
            </Button>
            <Button href={TRINKS_URL} variant="ghost" trackLabel="hero_trinks">
              Agendar online
            </Button>
          </motion.div>
        </div>

        {/* Cápsula de mídia — ecoa o formato dos espelhos do salão */}
        <motion.div
          variants={item}
          className="lg:col-span-5 lg:justify-self-end"
        >
          <div className="relative mx-auto w-[min(78vw,290px)]">
            <div
              className="relative overflow-hidden rounded-[999px] border border-luz/15
                         shadow-[0_30px_80px_-24px_rgba(0,0,0,0.85)]"
              style={{ aspectRatio: "9 / 16" }}
            >
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="/media/hero-teaser-poster.webp"
              >
                <source src="/media/hero-teaser.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 rounded-[999px] ring-1 ring-inset ring-verde-claro/20" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carvao/40 to-transparent" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
