import type { ReactNode } from "react";
import { trackCtaClick, notifyWhatsAppOpening } from "../../lib/analytics";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
  className?: string;
  trackLabel?: string;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-capsule px-6 py-3.5 " +
  "text-[0.95rem] font-medium tracking-wide transition-all duration-300 " +
  "focus-visible:outline-2 focus-visible:outline-offset-3";

const variants: Record<Variant, string> = {
  primary:
    "bg-verde-cerrado text-luz shadow-[0_8px_30px_-8px_rgba(30,58,48,0.9)] " +
    "hover:bg-verde-claro hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-10px_rgba(47,94,75,0.8)]",
  ghost:
    "border border-fumaca/40 text-luz/90 hover:border-couro hover:text-luz " +
    "hover:bg-luz/[0.04]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  external = true,
  className = "",
  trackLabel,
  ...rest
}: Props) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={() => {
        if (trackLabel) trackCtaClick(trackLabel);
        if (href.includes("wa.me")) notifyWhatsAppOpening();
      }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {icon}
      {children}
    </a>
  );
}
