import { QuizBlockRunner } from "../components/QuizBlockRunner";
import { blockTwoQuestions } from "../data/quizQuestions";
import type { QuizAnswerKey, QuizAnswers } from "../types/quiz";

interface QuizBlock2Props {
  answers: QuizAnswers;
  onAnswer: (key: QuizAnswerKey, value: string) => void;
  onComplete: () => void;
  onExitBack: () => void;
}

export function QuizBlock2({ answers, onAnswer, onComplete, onExitBack }: QuizBlock2Props) {
  return (
    <QuizBlockRunner
      questions={blockTwoQuestions}
      answers={answers}
      onAnswer={onAnswer}
      onBlockComplete={onComplete}
      progressStart={30}
      progressEnd={65}
      onExitBack={onExitBack}
    />
  );
}
