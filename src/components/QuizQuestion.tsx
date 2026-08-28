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

      <div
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
              <button
                key={option.value}
                onClick={() => onSelect(option.value)}
                className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition-all duration-150 active:scale-[0.98] ${
                  isSelected
                    ? "border-terracotta bg-blush/60"
                    : "border-cream-dark bg-white/60 hover:border-clay/50"
                }`}
              >
                <span className="text-3xl leading-none">{option.emoji}</span>
                <span className="text-sm font-medium text-ink">{option.label}</span>
                {isSelected && (
                  <Check className="ml-auto text-terracotta" size={20} strokeWidth={3} />
                )}
              </button>
            );
          }

          return (
            <motion.button
              key={option.value}
              onClick={() => onSelect(option.value)}
              whileTap={{ scale: 0.96 }}
              className={`relative flex flex-col items-center justify-center gap-2 rounded-2xl border-2 px-3 py-5 text-center transition-colors duration-150 ${
                isSelected
                  ? "border-terracotta bg-blush/60"
                  : "border-cream-dark bg-white/60 hover:border-clay/50"
              }`}
            >
              {isSelected && (
                <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta text-cream">
                  <Check size={12} strokeWidth={3} />
                </span>
              )}
              {Icon && (
                <Icon
                  size={26}
                  strokeWidth={1.75}
                  className={isSelected ? "text-terracotta" : "text-clay"}
                />
              )}
              <span className="text-sm font-medium leading-tight text-ink">
                {option.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
