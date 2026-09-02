import { Users } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { AmbientVideo } from "../components/AmbientVideo";
import { PrimaryButton } from "../components/PrimaryButton";

interface HeroProps {
  onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
  return (
    <ScreenShell className="justify-center gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold leading-tight text-ink">
          Descubra em 2 minutos o Modo do seu filho com o{" "}
          <span className="text-terracotta">EducaKids</span>
        </h1>
        <p className="mt-3 text-base text-ink-soft">
          Identifique o padrão comportamental por trás da birra e da desobediência —
          e ative o gatilho certo pra ele te obedecer ainda essa semana.
        </p>
      </div>

      <AmbientVideo src="/Loop1.mp4" className="aspect-[4/5] w-full" />

      <div className="flex items-center justify-center gap-2 rounded-full bg-sage/10 px-4 py-2 text-sm font-medium text-sage-dark">
        <Users size={16} />
        <span>+12 mil mães já descobriram o Modo do filho</span>
      </div>

      <PrimaryButton onClick={onStart} className="text-lg">
        Descobrir o Modo do meu filho
      </PrimaryButton>
    </ScreenShell>
  );
}
