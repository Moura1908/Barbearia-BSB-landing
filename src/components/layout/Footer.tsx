import { BUSINESS, INSTAGRAM_URL, WHATSAPP_URL } from "../../lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-luz/8 bg-carvao py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div className="flex items-center gap-3">
          <img src="/media/logobarb.png" alt="" className="h-9 w-9" />
          <div>
            <p className="font-display text-base font-semibold text-luz">{BUSINESS.name}</p>
            <p className="text-xs text-fumaca">{BUSINESS.city}</p>
          </div>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-fumaca">
          {BUSINESS.address}
          <br />
          {BUSINESS.addressRef}
        </p>

        <div className="flex items-center gap-5 text-sm">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-luz/70 transition-colors hover:text-luz"
          >
            WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-luz/70 transition-colors hover:text-luz"
          >
            Instagram
          </a>
        </div>
      </div>

      <p className="mt-10 text-center font-mono text-[0.7rem] uppercase tracking-[0.15em] text-fumaca/60">
        © {new Date().getFullYear()} A Barbearia · Guará II, Brasília
      </p>
    </footer>
  );
}
