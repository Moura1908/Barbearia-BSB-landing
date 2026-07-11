import { motion } from "framer-motion";
import { CATEGORIES, ANCHOR_SERVICE, type Service } from "../../data/services";
import { buildWhatsAppUrl } from "../../lib/constants";
import { WhatsAppIcon } from "../ui/icons";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";
import { trackCtaClick, notifyWhatsAppOpening } from "../../lib/analytics";

function serviceMessage(name: string) {
  return `Olá! Quero agendar: ${name}.`;
}

function serviceSlug(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
}

function ServiceRow({ service }: { service: Service }) {
  return (
    <a
      href={buildWhatsAppUrl(serviceMessage(service.name))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackCtaClick(`service_${serviceSlug(service.name)}`);
        notifyWhatsAppOpening();
      }}
      className="group flex items-center justify-between gap-4 border-b border-luz/8 py-4
                 transition-colors hover:border-couro/40"
    >
      <div className="min-w-0">
        <p className="truncate text-[0.98rem] text-luz/90 group-hover:text-luz">
          {service.name}
        </p>
        <div className="mt-0.5 flex items-center gap-2">
          <p className="font-mono text-xs text-fumaca">{service.duration}</p>
          {service.note && (
            <span className="rounded-capsule bg-verde-cerrado/50 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wide text-luz/90 sm:px-2.5 sm:py-1 sm:text-[0.65rem]">
              {service.note}
            </span>
          )}
        </div>
      </div>
      <span className="shrink-0 font-mono text-[0.95rem] text-luz">{service.price}</span>
    </a>
  );
}

export default function Services() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-carvao py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
            Serviços
          </span>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.01em] text-luz sm:text-5xl">
            Do corte ao cuidado completo
          </h2>
        </motion.div>

        {/* Combo âncora — define o teto de valor percebido */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-3xl
                     border border-verde-claro/30 bg-gradient-to-br from-verde-cerrado to-[#142b23] p-8 sm:p-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-luz/70">
            {ANCHOR_SERVICE.category}
          </span>
          <h3 className="mt-3 font-display text-2xl font-semibold text-luz sm:text-3xl">
            {ANCHOR_SERVICE.name}
          </h3>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-4xl font-medium text-luz sm:text-5xl">
                {ANCHOR_SERVICE.price}
              </span>
              <span className="ml-2 font-mono text-sm text-luz/60">
                · {ANCHOR_SERVICE.duration}
              </span>
            </div>
            <a
              href={buildWhatsAppUrl(serviceMessage(ANCHOR_SERVICE.name))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackCtaClick("services_anchor_combo");
                notifyWhatsAppOpening();
              }}
              className="inline-flex items-center gap-2.5 rounded-capsule bg-luz px-6 py-3.5
                         text-[0.95rem] font-medium text-verde-cerrado transition-transform
                         hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
              Agendar este combo
            </a>
          </div>
        </motion.div>

        {/* Catálogo completo por categoria */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mt-20 grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2"
        >
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.id} variants={fadeUp}>
              <h3 className="font-display text-xl font-semibold text-travertino">
                {cat.label}
              </h3>
              <div className="mt-2">
                {cat.services.map((s) => (
                  <ServiceRow key={s.name} service={s} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
