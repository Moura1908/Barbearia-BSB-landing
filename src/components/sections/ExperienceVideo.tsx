import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "../../lib/motion";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 translate-x-0.5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function ExperienceVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };

  return (
    <section id="experiencia" className="scroll-mt-20 bg-grafite/30 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="text-center"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-couro">
            A experiência
          </span>
          <h2 className="mx-auto mt-4 max-w-xl font-display text-4xl font-semibold tracking-[-0.01em] text-luz sm:text-5xl">
            Do dia corrido para a cabeça no lugar
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative mx-auto mt-12 aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-3xl
                     border border-luz/10 bg-carvao shadow-[0_30px_70px_-25px_rgba(0,0,0,0.6)]"
        >
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls={playing}
            playsInline
            poster="/media/hero-teaser-poster.webp"
            onPause={() => setPlaying(false)}
          >
            <source src="/media/experiencia.mp4" type="video/mp4" />
          </video>

          {!playing && (
            <button
              onClick={handlePlay}
              aria-label="Reproduzir vídeo da experiência"
              className="group absolute inset-0 flex items-center justify-center bg-carvao/25 transition-colors hover:bg-carvao/35"
            >
              <span
                className="flex h-16 w-16 items-center justify-center rounded-full bg-luz text-verde-cerrado
                           shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-transform group-hover:scale-105"
              >
                <PlayIcon />
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
