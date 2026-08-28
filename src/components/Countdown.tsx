import { useEffect, useRef, useState } from "react";
import { Timer } from "lucide-react";

interface CountdownProps {
  initialSeconds: number;
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function Countdown({ initialSeconds }: CountdownProps) {
  // O tempo restante é sempre derivado do instante-alvo (relógio real), não
  // de um contador que se acumula a cada tick — isso evita deriva (drift)
  // caso o intervalo atrase, a aba fique em segundo plano, ou o efeito rode
  // mais de uma vez (ex: StrictMode em dev). O cálculo com Date.now() só
  // acontece dentro do efeito, nunca durante a renderização.
  const deadlineRef = useRef<number | null>(null);
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    deadlineRef.current = Date.now() + initialSeconds * 1000;

    const tick = () => {
      const secondsLeft = Math.max(
        0,
        Math.round(((deadlineRef.current ?? Date.now()) - Date.now()) / 1000)
      );
      setRemaining(secondsLeft);
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [initialSeconds]);

  return (
    <div className="flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-cream">
      <Timer size={16} className="text-terracotta-light" />
      <span className="text-sm font-medium">Oferta expira em</span>
      <span className="font-mono text-base font-bold tabular-nums">
        {formatTime(remaining)}
      </span>
    </div>
  );
}
