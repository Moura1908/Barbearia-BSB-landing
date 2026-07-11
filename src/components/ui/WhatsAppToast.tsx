import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "./icons";
import { WHATSAPP_OPEN_EVENT } from "../../lib/analytics";

const VISIBLE_MS = 2200;

export default function WhatsAppToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const onOpen = () => {
      setVisible(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setVisible(false), VISIBLE_MS);
    };
    window.addEventListener(WHATSAPP_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(WHATSAPP_OPEN_EVENT, onOpen);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center sm:justify-end sm:pr-5"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 rounded-capsule border border-luz/10 bg-grafite/95
                       px-4 py-2.5 text-sm text-luz shadow-[0_10px_35px_-8px_rgba(0,0,0,0.7)] backdrop-blur-md"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-verde-claro" />
            Abrindo o WhatsApp…
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
