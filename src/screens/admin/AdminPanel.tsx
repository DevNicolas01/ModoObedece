import { useEffect, useState } from "react";
import { LogOut, ShieldCheck } from "lucide-react";
import { setAdminMode } from "../../lib/adminMode";
import { navigate } from "../../lib/router";
import { getLastAnswers, getLastLead } from "../../lib/lastSession";
import { MOCK_ANSWER_PRESETS } from "../../data/mockData";
import { SkipQuizTab } from "./SkipQuizTab";
import { StepsGridTab } from "./StepsGridTab";
import { ScreenPreview } from "./ScreenPreview";
import type { StepId } from "./stepList";
import type { ProfileId, QuizAnswers } from "../../types/quiz";

type Tab = "skip" | "steps";

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("skip");
  const [selectedProfile, setSelectedProfile] = useState<ProfileId>("testando_limites");
  const [preview, setPreview] = useState<{ stepId: StepId; answers: QuizAnswers; nomeCrianca?: string } | null>(
    null
  );

  useEffect(() => {
    document.title = "Admin — Modo Obedece";
  }, []);

  const lastAnswers = getLastAnswers();
  const lastLead = getLastLead();

  function handleLogout() {
    setAdminMode(false);
    navigate("/admin-login", true);
  }

  function handleOpenStep(stepId: StepId) {
    setPreview({ stepId, answers: MOCK_ANSWER_PRESETS[selectedProfile] });
  }

  function handleSkipTo(stepId: StepId, mockAnswers: QuizAnswers, useReal: boolean) {
    if (useReal && lastAnswers) {
      setPreview({ stepId, answers: lastAnswers, nomeCrianca: lastLead?.nome_crianca });
    } else {
      setPreview({ stepId, answers: mockAnswers });
    }
  }

  if (preview) {
    return (
      <ScreenPreview
        stepId={preview.stepId}
        answers={preview.answers}
        nomeCrianca={preview.nomeCrianca}
        onExit={() => setPreview(null)}
      />
    );
  }

  return (
    <div className="mx-auto min-h-dvh w-full max-w-md bg-cream px-5 pb-10 pt-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="text-sage-dark" />
          <h1 className="text-lg font-semibold text-ink">Admin — Modo Obedece</h1>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-xs font-medium text-ink-faint hover:text-ink"
        >
          <LogOut size={14} /> Sair
        </button>
      </div>

      <p className="mb-4 flex items-center gap-1.5 rounded-xl bg-ink/5 px-3 py-2 text-xs text-ink-soft">
        Enquanto o modo admin estiver ativo, nenhum evento do Pixel do Meta é
        disparado nesta sessão.
      </p>

      <div className="mb-5 flex gap-2 rounded-xl bg-cream-dark p-1">
        <button
          onClick={() => setTab("skip")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
            tab === "skip" ? "bg-white text-ink shadow-sm" : "text-ink-soft"
          }`}
        >
          Pular quiz
        </button>
        <button
          onClick={() => setTab("steps")}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition-colors ${
            tab === "steps" ? "bg-white text-ink shadow-sm" : "text-ink-soft"
          }`}
        >
          Ver etapas
        </button>
      </div>

      {tab === "skip" ? (
        <SkipQuizTab
          selectedProfile={selectedProfile}
          onSelectProfile={setSelectedProfile}
          hasRealAnswers={Boolean(lastAnswers)}
          onSkipTo={handleSkipTo}
        />
      ) : (
        <StepsGridTab
          selectedProfile={selectedProfile}
          onSelectProfile={setSelectedProfile}
          onOpenStep={handleOpenStep}
        />
      )}
    </div>
  );
}
