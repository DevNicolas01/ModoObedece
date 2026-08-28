import { QuizBlockRunner } from "../components/QuizBlockRunner";
import { blockThreeQuestions } from "../data/quizQuestions";
import type { QuizAnswerKey, QuizAnswers } from "../types/quiz";

interface QuizBlock3Props {
  answers: QuizAnswers;
  onAnswer: (key: QuizAnswerKey, value: string) => void;
  onComplete: () => void;
  onExitBack: () => void;
}

export function QuizBlock3({ answers, onAnswer, onComplete, onExitBack }: QuizBlock3Props) {
  return (
    <QuizBlockRunner
      questions={blockThreeQuestions}
      answers={answers}
      onAnswer={onAnswer}
      onBlockComplete={onComplete}
      progressStart={65}
      progressEnd={100}
      onExitBack={onExitBack}
    />
  );
}
