import { motion } from "framer-motion";

type Props = {
  className?: string;
  tone?: "on-dark" | "on-light";
};

/**
 * Divisor de seção — a "linha de luz" se resolve no skyline modernista de
 * Brasília (Congresso, Ponte JK, Catedral), ecoando o line-art a giz dos
 * espelhos reais do salão. Traço único, sem preenchimento.
 */
export default function SkylineDivider({ className = "", tone = "on-dark" }: Props) {
  const stroke = tone === "on-dark" ? "#8C8C88" : "#1E3A30";

  return (
    <div className={`flex justify-center py-2 ${className}`} aria-hidden="true">
      <svg
        width="280"
        height="46"
        viewBox="0 0 280 46"
        fill="none"
        role="presentation"
      >
        <motion.path
          d="M0 40
             L38 40 L38 22 L46 22 L46 40
             L64 40 Q64 16 78 16 Q92 16 92 40
             L112 40 L112 30 L120 24 L128 30 L128 40
             L152 40 L152 8 Q152 4 156 4 Q160 4 160 8 L160 40
             L184 40 Q184 18 198 18 Q212 18 212 40
             L236 40 L236 26 L244 20 L252 26 L252 40
             L280 40"
          stroke={stroke}
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
