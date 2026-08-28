import { Play, Star, UserRound } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { PrimaryButton } from "../components/PrimaryButton";
import { testimonials } from "../data/testimonials";

interface SocialProofProps {
  onNext: () => void;
}

export function SocialProof({ onNext }: SocialProofProps) {
  return (
    <ScreenShell className="gap-6 pt-10">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-ink">
          Mães que já descobriram o Modo do filho
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          Arraste pro lado para ver mais depoimentos
        </p>
      </div>

      <div
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
        style={{
          WebkitMaskImage: "linear-gradient(to right, black 90%, transparent 100%)",
          maskImage: "linear-gradient(to right, black 90%, transparent 100%)",
        }}
      >
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex h-[302px] w-[74%] flex-shrink-0 snap-center flex-col gap-3 rounded-2xl border border-cream-dark bg-white/70 p-4"
          >
            {t.isVideo ? (
              // ESPAÇO PARA VÍDEO: depoimento em vídeo, formato retrato
              // estilo Reels — thumbnail real do vídeo entra aqui, com o
              // botão de play sobreposto.
              <div className="relative flex h-28 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-clay/40 bg-cream-dark/70">
                <span className="absolute inset-x-0 top-2 px-2 text-center text-[10px] font-medium leading-tight text-ink-soft">
                  Depoimento em vídeo
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta text-cream shadow-md">
                  <Play size={16} fill="currentColor" strokeWidth={0} />
                </div>
              </div>
            ) : (
              <div className="flex flex-shrink-0 items-center gap-3">
                {/* ESPAÇO PARA FOTO: foto de perfil redonda da mãe */}
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 border-dashed border-clay/40 bg-cream-dark/70 text-clay/60">
                  <UserRound size={20} />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
                  <p className="truncate text-xs text-ink-faint">{t.childAge}</p>
                </div>
              </div>
            )}

            <div className="flex flex-shrink-0 gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < t.stars ? "fill-terracotta text-terracotta" : "text-cream-dark"}
                />
              ))}
            </div>

            <p className="line-clamp-4 text-sm leading-relaxed text-ink-soft">
              “{t.text}”
            </p>

            {t.isVideo && (
              <div className="mt-auto flex-shrink-0">
                <p className="truncate text-sm font-semibold text-ink">{t.name}</p>
                <p className="truncate text-xs text-ink-faint">{t.childAge}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <PrimaryButton onClick={onNext}>Ver oferta completa</PrimaryButton>
    </ScreenShell>
  );
}
