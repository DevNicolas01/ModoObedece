import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScreenShell } from "../components/ScreenShell";

interface LoadingProps {
  onDone: () => void;
}

const MESSAGES = [
  "Analisando padrão comportamental...",
  "Cruzando respostas com perfil de idade...",
  "Calibrando o Modo Obedece ideal para o seu filho...",
];

const STEP_MS = 1500;

export function Loading({ onDone }: LoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => Math.min(prev + 1, MESSAGES.length - 1));
    }, STEP_MS);

    const timeout = window.setTimeout(() => {
      onDone();
    }, STEP_MS * MESSAGES.length + 500);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ScreenShell className="flex-1 items-center justify-center gap-8 text-center">
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border-4 border-cream-dark" />
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-terracotta"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="text-base font-medium text-ink-soft"
        >
          {MESSAGES[messageIndex]}
        </motion.p>
      </AnimatePresence>
    </ScreenShell>
  );
}
