import { HeartHandshake } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { ProgressBar } from "../components/ProgressBar";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { PrimaryButton } from "../components/PrimaryButton";
import { buildValidationCopy } from "../data/patternBreakCopy";
import { blockThreeQuestions, blockTwoQuestions } from "../data/quizQuestions";
import type { QuizAnswers } from "../types/quiz";

const REMAINING_QUESTIONS = blockTwoQuestions.length + blockThreeQuestions.length;

interface PatternBreak1Props {
  answers: QuizAnswers;
  onNext: () => void;
}

export function PatternBreak1({ answers, onNext }: PatternBreak1Props) {
  const copy = buildValidationCopy(answers.comportamento_principal, answers.idade);

  return (
    <>
      <ProgressBar percent={30} />
      <ScreenShell withTopPadding className="justify-center gap-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage/15 text-sage-dark">
          <HeartHandshake size={28} strokeWidth={1.75} />
        </div>

        <h2 className="text-2xl font-semibold leading-snug text-ink">{copy}</h2>

        {/* ESPAÇO PARA FOTO: imagem ilustrativa de acolhimento/empatia — por
            exemplo, mãe respirando fundo ou abraçando o filho após um momento
            difícil. Transmite compreensão, não julgamento. */}
        <MediaPlaceholder
          kind="photo"
          label="Imagem ilustrativa de acolhimento e empatia"
          className="aspect-[4/3] w-full"
        />

        <p className="text-sm text-ink-soft">
          {REMAINING_QUESTIONS === 1
            ? "Falta só mais 1 pergunta rápida"
            : `Faltam só mais ${REMAINING_QUESTIONS} perguntas rápidas`}{" "}
          pra identificarmos exatamente o padrão do seu filho.
        </p>

        <PrimaryButton onClick={onNext}>Entendi, continuar</PrimaryButton>
      </ScreenShell>
    </>
  );
}
