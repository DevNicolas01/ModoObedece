import { useState } from "react";
import { ProgressBar } from "./ProgressBar";
import { ScreenShell } from "./ScreenShell";
import { QuizQuestion } from "./QuizQuestion";
import type { QuizQuestionDef } from "../types/quiz";

interface QuestionPreviewProps {
  question: QuizQuestionDef;
  progress: number;
  questionNumber: number;
  totalQuestions: number;
}

/**
 * Mostra uma única pergunta do quiz isolada, pro admin revisar copy/design
 * sem passar pelo fluxo real — selecionar uma opção só atualiza o estado
 * visual local, não avança pra próxima tela.
 */
export function QuestionPreview({
  question,
  progress,
  questionNumber,
  totalQuestions,
}: QuestionPreviewProps) {
  const [selected, setSelected] = useState<string | undefined>(undefined);

  return (
    <>
      <ProgressBar percent={progress} />
      <ScreenShell withTopPadding>
        <QuizQuestion
          question={question}
          selectedValue={selected}
          onSelect={setSelected}
          questionNumber={questionNumber}
          totalQuestions={totalQuestions}
        />
      </ScreenShell>
    </>
  );
}
