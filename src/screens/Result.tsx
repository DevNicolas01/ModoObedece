import { Sparkles } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { UrgencyGauge } from "../components/UrgencyGauge";
import { PrimaryButton } from "../components/PrimaryButton";
import type { ProfileResult } from "../types/quiz";

interface ResultProps {
  profile: ProfileResult;
  nomeCrianca: string;
  onNext: () => void;
}

export function Result({ profile, nomeCrianca, onNext }: ResultProps) {
  return (
    <ScreenShell className="gap-5 pt-10">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-sage-dark">
          Resultado de {nomeCrianca || "seu filho(a)"}
        </span>
      </div>

      {/* ESPAÇO PARA ILUSTRAÇÃO/BADGE: elemento visual tipo "resultado de
          teste de personalidade" — um selo/emblema ilustrado representando o
          perfil comportamental, pensado pra ser compartilhável em stories. */}
      <MediaPlaceholder
        kind="photo"
        label={`Badge ilustrado do perfil: ${profile.nome}`}
        className="mx-auto aspect-square w-40"
      />

      <div className="text-center">
        <h1 className="flex items-center justify-center gap-2 text-2xl font-semibold text-ink">
          <Sparkles className="text-terracotta" size={22} />
          {profile.nome}
        </h1>
        <p className="mt-2 text-sm font-medium text-ink-soft">{profile.resumo}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-white/60 p-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">O que está acontecendo</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{profile.descricao}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Por que ele(a) age assim</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{profile.porque}</p>
        </div>
      </div>

      <UrgencyGauge value={profile.urgencia} label={profile.urgenciaLabel} />

      <PrimaryButton onClick={onNext}>Ver o plano feito pro Modo do meu filho</PrimaryButton>
    </ScreenShell>
  );
}
