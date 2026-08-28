import { motion } from "framer-motion";
import { Gauge } from "lucide-react";

interface UrgencyGaugeProps {
  value: number;
  label: string;
}

export function UrgencyGauge({ value, label }: UrgencyGaugeProps) {
  return (
    <div className="w-full rounded-2xl border border-cream-dark bg-white/60 p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-sm font-medium text-ink">
          <Gauge size={16} className="text-terracotta" />
          Nível de urgência de intervenção
        </span>
        <span className="text-sm font-semibold text-terracotta">{label}</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-cream-dark">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sage via-terracotta-light to-terracotta"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-ink-faint">
        <span>Leve</span>
        <span>Moderado</span>
        <span>Alto</span>
      </div>
    </div>
  );
}
