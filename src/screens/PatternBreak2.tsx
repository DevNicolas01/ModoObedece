import { ShieldCheck } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { ProgressBar } from "../components/ProgressBar";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { PrimaryButton } from "../components/PrimaryButton";
import { blockThreeQuestions } from "../data/quizQuestions";

const REMAINING_QUESTIONS = blockThreeQuestions.length;

interface PatternBreak2Props {
  onNext: () => void;
}

export function PatternBreak2({ onNext }: PatternBreak2Props) {
  return (
    <>
      <ProgressBar percent={65} />
      <ScreenShell withTopPadding className="justify-center gap-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
          <ShieldCheck size={28} strokeWidth={1.75} />
        </div>

        <h2 className="text-2xl font-semibold leading-snug text-ink">
          Mães que aplicam o gatilho certo relatam mudança no comportamento em
          poucos dias
        </h2>

        {/* ESPAÇO PARA FOTO OU VÍDEO CURTO: depoimento em miniatura ou selo de
            credibilidade (ex: print de mensagem real, foto de mãe sorrindo
            com o filho, ou vídeo curto de depoimento). */}
        <MediaPlaceholder
          kind="video"
          label="Depoimento em miniatura ou selo de credibilidade"
          className="aspect-video w-full"
        />

        <p className="text-sm text-ink-soft">
          Só {REMAINING_QUESTIONS === 1 ? "falta mais 1 pergunta rápida" : `faltam mais ${REMAINING_QUESTIONS} perguntas rápidas`} pra
          fechar o diagnóstico completo.
        </p>

        <PrimaryButton onClick={onNext}>Entendi, continuar</PrimaryButton>
      </ScreenShell>
    </>
  );
}
