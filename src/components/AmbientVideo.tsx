interface AmbientVideoProps {
  src: string;
  className?: string;
}

/** Vídeo de fundo, em loop e sem áudio — usado como elemento decorativo/emocional. */
export function AmbientVideo({ src, className = "" }: AmbientVideoProps) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className={`rounded-3xl object-cover ${className}`}
    />
  );
}
