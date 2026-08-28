import { QuizBlockRunner } from "../components/QuizBlockRunner";
import { blockOneQuestions } from "../data/quizQuestions";
import type { QuizAnswerKey, QuizAnswers } from "../types/quiz";

interface QuizBlock1Props {
  answers: QuizAnswers;
  onAnswer: (key: QuizAnswerKey, value: string) => void;
  onComplete: () => void;
  onExitBack: () => void;
}

export function QuizBlock1({ answers, onAnswer, onComplete, onExitBack }: QuizBlock1Props) {
  return (
    <QuizBlockRunner
      questions={blockOneQuestions}
      answers={answers}
      onAnswer={onAnswer}
      onBlockComplete={onComplete}
      progressStart={4}
      progressEnd={30}
      onExitBack={onExitBack}
    />
  );
}
