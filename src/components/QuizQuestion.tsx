import { motion } from "framer-motion";
import { Check, ChevronLeft } from "lucide-react";
import type { QuizQuestionDef } from "../types/quiz";

interface QuizQuestionProps {
  question: QuizQuestionDef;
  selectedValue?: string;
  onSelect: (value: string) => void;
  questionNumber: number;
  totalQuestions: number;
  onBack?: () => void;
}

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 420, damping: 26 },
  },
};

function SelectedBadge() {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -35 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 15 }}
      className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-cream"
    >
      <Check size={12} strokeWidth={3} />
    </motion.span>
  );
}

function SelectionRipple() {
  return (
    <motion.span
      initial={{ scale: 0.6, opacity: 0.5 }}
      animate={{ scale: 1.9, opacity: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 rounded-2xl bg-terracotta/30"
    />
  );
}

export function QuizQuestion({
  question,
  selectedValue,
  onSelect,
  questionNumber,
  totalQuestions,
  onBack,
}: QuizQuestionProps) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center gap-2">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Voltar para a pergunta anterior"
            className="-ml-1.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-ink-soft hover:bg-cream-dark"
          >
            <ChevronLeft size={18} />
          </button>
        )}
        <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
          {question.eyebrow} · Pergunta {questionNumber} de {totalQuestions}
        </span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold leading-snug text-ink">
        {question.title}
      </h2>
      {question.subtitle && (
        <p className="mt-2 text-sm text-ink-soft">{question.subtitle}</p>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className={
          question.type === "emoji"
            ? "mt-8 flex flex-1 flex-col justify-center gap-3"
            : "mt-8 grid flex-1 auto-rows-min grid-cols-2 gap-3 content-start"
        }
      >
        {question.options.map((option) => {
          const isSelected = selectedValue === option.value;
          const Icon = option.icon;

          if (question.type === "emoji") {
            return (
              <motion.button
                key={option.value}
                variants={itemVariants}
                onClick={() => onSelect(option.value)}
                whileTap={{ scale: 0.96 }}
                className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border-2 px-4 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? "border-terracotta bg-blush/60"
                    : "border-cream-dark bg-white/60 hover:border-clay/50"
                }`}
              >
                {isSelected && <SelectionRipple />}
                <motion.span
                  className="text-3xl leading-none"
                  animate={isSelected ? { scale: [1, 1.3, 1], rotate: [0, -8, 8, 0] } : {}}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  {option.emoji}
                </motion.span>
                <span className="text-sm font-medium text-ink">{option.label}</span>
                {isSelected && (
                  <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-terracotta text-cream">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
              </motion.button>
            );
          }

          return (
            <motion.button
              key={option.value}
              variants={itemVariants}
              onClick={() => onSelect(option.value)}
              whileTap={{ scale: 0.96 }}
              className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 px-3 py-5 text-center transition-colors duration-150 ${
                isSelected
                  ? "border-terracotta bg-blush/60"
                  : "border-cream-dark bg-white/60 hover:border-clay/50"
              }`}
            >
              {isSelected && (
                <>
                  <SelectionRipple />
                  <SelectedBadge />
                </>
              )}
              <motion.div
                className="flex flex-col items-center gap-2"
                animate={isSelected ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {Icon && (
                  <motion.span
                    animate={isSelected ? { scale: [1, 1.25, 1], rotate: [0, -10, 10, 0] } : {}}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <Icon
                      size={26}
                      strokeWidth={1.75}
                      className={isSelected ? "text-terracotta" : "text-clay"}
                    />
                  </motion.span>
                )}
                <span className="text-sm font-medium leading-tight text-ink">
                  {option.label}
                </span>
              </motion.div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
