import { PROFILE_LABELS } from "../../data/mockData";
import type { ProfileId } from "../../types/quiz";

const PROFILE_IDS = Object.keys(PROFILE_LABELS) as ProfileId[];

interface ProfileSelectorProps {
  value: ProfileId;
  onChange: (id: ProfileId) => void;
}

export function ProfileSelector({ value, onChange }: ProfileSelectorProps) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-faint">
        Perfil de exemplo (respostas mock)
      </p>
      <div className="flex flex-wrap gap-2">
        {PROFILE_IDS.map((id) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`rounded-full border-2 px-3 py-1.5 text-xs font-medium transition-colors ${
              value === id
                ? "border-terracotta bg-blush/60 text-terracotta"
                : "border-cream-dark bg-white/60 text-ink-soft"
            }`}
          >
            {PROFILE_LABELS[id]}
          </button>
        ))}
      </div>
    </div>
  );
}
