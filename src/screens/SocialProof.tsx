import { useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { PrimaryButton } from "../components/PrimaryButton";
import { TapToPlayVideo } from "../components/TapToPlayVideo";
import { testimonials } from "../data/testimonials";

interface SocialProofProps {
  onNext: () => void;
}

const AVATAR_PALETTE = [
  "bg-terracotta text-cream",
  "bg-clay text-cream",
  "bg-ink text-cream",
  "bg-cream-dark text-ink",
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function SocialProof({ onNext }: SocialProofProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startX: number; scrollLeft: number; moved: boolean } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? track.clientWidth * 0.74) + 16;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onPointerDown = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    drag.current = { startX: e.clientX, scrollLeft: track.scrollLeft, moved: false };
    setIsDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!track || !drag.current) return;
    const delta = e.clientX - drag.current.startX;
    if (Math.abs(delta) > 3) drag.current.moved = true;
    track.scrollLeft = drag.current.scrollLeft - delta;
  };

  const endDrag = (e: PointerEvent) => {
    const track = trackRef.current;
    if (track && drag.current?.moved) {
      // evita disparar clique em cards após um arraste
      e.preventDefault();
    }
    drag.current = null;
    setIsDragging(false);
  };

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

      <div className="relative">
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 select-none ${
            isDragging ? "cursor-grabbing snap-none" : "cursor-grab"
          }`}
          style={{
            WebkitMaskImage: "linear-gradient(to right, black 90%, transparent 100%)",
            maskImage: "linear-gradient(to right, black 90%, transparent 100%)",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              data-card
              className="flex h-[302px] w-[74%] flex-shrink-0 snap-center flex-col gap-3 rounded-2xl border border-cream-dark bg-white/70 p-4 shadow-sm"
            >
              {t.isVideo && t.videoSrc ? (
                <TapToPlayVideo src={t.videoSrc} className="h-28 flex-shrink-0" rounded="rounded-xl" />
              ) : (
                <div className="flex flex-shrink-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                      AVATAR_PALETTE[i % AVATAR_PALETTE.length]
                    }`}
                  >
                    {initials(t.name)}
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

        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Depoimento anterior"
          className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream-dark bg-white text-ink shadow-md transition hover:bg-cream-dark sm:flex h-9 w-9"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Próximo depoimento"
          className="absolute right-0 top-1/2 hidden translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream-dark bg-white text-ink shadow-md transition hover:bg-cream-dark sm:flex h-9 w-9"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <PrimaryButton onClick={onNext}>Ver oferta completa</PrimaryButton>
    </ScreenShell>
  );
}
