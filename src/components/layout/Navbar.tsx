import { useEffect, useState } from "react";
import Button from "../ui/Button";
import { WhatsAppIcon } from "../ui/icons";
import { WHATSAPP_URL } from "../../lib/constants";

const LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Localização", href: "#localizacao" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-luz/8 bg-carvao/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="A Barbearia — início">
          <img src="/media/logobarb.png" alt="" className="h-10 w-10" />
          <span className="font-display text-lg font-semibold tracking-wide text-luz">
            A Barbearia
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-luz/70 transition-colors hover:text-luz"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <Button
          href={WHATSAPP_URL}
          className="!px-4 !py-2.5 !text-sm"
          icon={<WhatsAppIcon className="h-4 w-4" />}
          aria-label="Agendar pelo WhatsApp"
          trackLabel="navbar_whatsapp"
        >
          <span className="hidden sm:inline">Agendar</span>
        </Button>
      </nav>
    </header>
  );
}
