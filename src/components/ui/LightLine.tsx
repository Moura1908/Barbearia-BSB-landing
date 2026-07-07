import { motion } from "framer-motion";

type Props = {
  className?: string;
  delay?: number;
  /** comprimento visual da linha em px na base do desenho */
  width?: number;
};

/**
 * "A linha de luz" — assinatura da marca. Um traço luminoso fino que se desenha
 * ao entrar na tela, ecoando as linhas de LED do salão.
 * Reduced-motion é tratado globalmente via @media em index.css (a transição
 * colapsa para ~0ms, então a linha aparece já desenhada sem lógica extra aqui).
 */
export default function LightLine({ className = "", delay = 0.3, width = 220 }: Props) {
  return (
    <svg
      className={className}
      width={width}
      height="8"
      viewBox={`0 0 ${width} 8`}
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id="ll-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#F3ECDD" stopOpacity="0" />
          <stop offset="0.15" stopColor="#F3ECDD" stopOpacity="0.9" />
          <stop offset="0.85" stopColor="#2F5E4B" stopOpacity="0.9" />
          <stop offset="1" stopColor="#2F5E4B" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.line
        x1="0"
        y1="4"
        x2={width}
        y2="4"
        stroke="url(#ll-grad)"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ filter: "drop-shadow(0 0 4px rgba(243,236,221,0.35))" }}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
