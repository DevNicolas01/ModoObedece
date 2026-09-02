import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface TapToPlayVideoProps {
  src: string;
  className?: string;
  rounded?: string;
}

/** Vídeo com som (depoimento etc.) — só toca quando a pessoa toca no play. */
export function TapToPlayVideo({ src, className = "", rounded = "rounded-3xl" }: TapToPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function handlePlay() {
    setPlaying(true);
    videoRef.current?.play();
  }

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        controls={playing}
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Reproduzir vídeo"
          className="absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors hover:bg-ink/20"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-terracotta text-cream shadow-lg">
            <Play size={22} fill="currentColor" strokeWidth={0} />
          </span>
        </button>
      )}
    </div>
  );
}
