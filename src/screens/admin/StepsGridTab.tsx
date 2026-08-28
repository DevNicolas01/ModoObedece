import { ProfileSelector } from "./ProfileSelector";
import { STEP_LIST, type StepId } from "./stepList";
import type { ProfileId } from "../../types/quiz";

interface StepsGridTabProps {
  selectedProfile: ProfileId;
  onSelectProfile: (id: ProfileId) => void;
  onOpenStep: (id: StepId) => void;
}

export function StepsGridTab({
  selectedProfile,
  onSelectProfile,
  onOpenStep,
}: StepsGridTabProps) {
  const groups = [...new Set(STEP_LIST.map((item) => item.group))];

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-ink-soft">
        Abre cada tela do funil isolada, com dados mock, pra revisar copy e
        design sem responder o quiz do zero.
      </p>

      <ProfileSelector value={selectedProfile} onChange={onSelectProfile} />

      {groups.map((group) => (
        <div key={group}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-faint">
            {group}
          </p>
          <div className="grid grid-cols-1 gap-2">
            {STEP_LIST.filter((item) => item.group === group).map((item) => (
              <button
                key={item.id}
                onClick={() => onOpenStep(item.id)}
                className="rounded-xl border border-cream-dark bg-white/70 px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:border-terracotta hover:bg-blush/40"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
