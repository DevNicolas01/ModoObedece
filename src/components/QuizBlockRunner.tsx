import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProgressBar } from "./ProgressBar";
import { ScreenShell } from "./ScreenShell";
import { QuizQuestion } from "./QuizQuestion";
import type { QuizAnswerKey, QuizAnswers, QuizQuestionDef } from "../types/quiz";

interface QuizBlockRunnerProps {
  questions: QuizQuestionDef[];
  answers: QuizAnswers;
  onAnswer: (key: QuizAnswerKey, value: string) => void;
  onBlockComplete: () => void;
  progressStart: number;
  progressEnd: number;
  /** Chamado quando o usuário volta a partir da primeira pergunta do bloco. */
  onExitBack?: () => void;
}

const SELECT_DELAY_MS = 380;

export function QuizBlockRunner({
  questions,
  answers,
  onAnswer,
  onBlockComplete,
  progressStart,
  progressEnd,
  onExitBack,
}: QuizBlockRunnerProps) {
  const [index, setIndex] = useState(0);
  const question = questions[index];

  const progress =
    progressStart + (index / questions.length) * (progressEnd - progressStart);

  function handleSelect(value: string) {
    onAnswer(question.key, value);

    window.setTimeout(() => {
      if (index === questions.length - 1) {
        onBlockComplete();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, SELECT_DELAY_MS);
  }

  function handleBack() {
    if (index > 0) {
      setIndex((prev) => prev - 1);
    } else {
      onExitBack?.();
    }
  }

  return (
    <>
      <ProgressBar percent={progress} />
      <ScreenShell withTopPadding className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={question.key}
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -40, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="flex flex-1 flex-col"
          >
            <QuizQuestion
              question={question}
              selectedValue={answers[question.key]}
              onSelect={handleSelect}
              questionNumber={index + 1}
              totalQuestions={questions.length}
              onBack={index > 0 || onExitBack ? handleBack : undefined}
            />
          </motion.div>
        </AnimatePresence>
      </ScreenShell>
    </>
  );
}
