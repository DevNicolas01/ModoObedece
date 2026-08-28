import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ProfileSelector } from "./ProfileSelector";
import { MOCK_ANSWER_PRESETS } from "../../data/mockData";
import type { ProfileId, QuizAnswers } from "../../types/quiz";
import type { StepId } from "./stepList";

interface SkipQuizTabProps {
  selectedProfile: ProfileId;
  onSelectProfile: (id: ProfileId) => void;
  hasRealAnswers: boolean;
  onSkipTo: (stepId: StepId, answers: QuizAnswers, useReal: boolean) => void;
}

export function SkipQuizTab({
  selectedProfile,
  onSelectProfile,
  hasRealAnswers,
  onSkipTo,
}: SkipQuizTabProps) {
  const [source, setSource] = useState<"mock" | "real">("mock");

  function handleGo(stepId: StepId) {
    const useReal = source === "real" && hasRealAnswers;
    onSkipTo(stepId, MOCK_ANSWER_PRESETS[selectedProfile], useReal);
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-ink-soft">
        Preenche o quiz inteiro automaticamente e cai direto em uma tela de
        conversão — sem passar pelas perguntas.
      </p>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-faint">
          Fonte das respostas
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setSource("mock")}
            className={`flex-1 rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-colors ${
              source === "mock"
                ? "border-terracotta bg-blush/60 text-terracotta"
                : "border-cream-dark text-ink-soft"
            }`}
          >
            Perfil de exemplo
          </button>
          <button
            onClick={() => hasRealAnswers && setSource("real")}
            disabled={!hasRealAnswers}
            className={`flex-1 rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              source === "real"
                ? "border-terracotta bg-blush/60 text-terracotta"
                : "border-cream-dark text-ink-soft"
            }`}
          >
            Últimas respostas reais
          </button>
        </div>
        {!hasRealAnswers && (
          <p className="mt-1.5 text-xs text-ink-faint">
            Nenhuma sessão real encontrada ainda neste navegador — responda o
            quiz publicamente uma vez pra habilitar essa opção.
          </p>
        )}
      </div>

      {source === "mock" && (
        <ProfileSelector value={selectedProfile} onChange={onSelectProfile} />
      )}

      {source === "real" && hasRealAnswers && (
        <p className="flex items-center gap-1.5 rounded-xl bg-sage/10 px-3 py-2 text-xs text-sage-dark">
          <CheckCircle2 size={14} /> Vai usar as respostas da última sessão real
          salva neste navegador.
        </p>
      )}

      <div className="flex flex-col gap-2">
        <button
          onClick={() => handleGo("result")}
          className="w-full rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark"
        >
          Ir direto pro Resultado
        </button>
        <button
          onClick={() => handleGo("offer")}
          className="w-full rounded-xl border-2 border-terracotta px-4 py-3 text-sm font-semibold text-terracotta transition-colors hover:bg-terracotta/10"
        >
          Ir direto pra Oferta
        </button>
      </div>
    </div>
  );
}
