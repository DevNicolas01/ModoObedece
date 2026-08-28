import { motion } from "framer-motion";

interface ProgressBarProps {
  percent: number;
}

export function ProgressBar({ percent }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div className="fixed top-0 left-0 right-0 z-40 bg-cream/90 backdrop-blur-sm px-4 pt-3 pb-2 safe-top">
      <div className="mx-auto max-w-md">
        <div className="h-2 w-full overflow-hidden rounded-full bg-cream-dark">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-terracotta-light to-terracotta"
            initial={false}
            animate={{ width: `${clamped}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}
