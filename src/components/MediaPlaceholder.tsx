import { ImageIcon, Play, Video } from "lucide-react";

interface MediaPlaceholderProps {
  kind: "photo" | "video";
  label: string;
  className?: string;
  rounded?: string;
}

/**
 * Placeholder visual para espaços de mídia (foto/vídeo) que serão
 * substituídos por assets reais depois. Mantém a proporção e o layout
 * final já corretos para facilitar a troca.
 */
export function MediaPlaceholder({
  kind,
  label,
  className = "",
  rounded = "rounded-3xl",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 border-2 border-dashed border-clay/40 bg-cream-dark/70 text-center ${rounded} ${className}`}
    >
      {kind === "photo" ? (
        <ImageIcon className="text-clay/60" size={28} strokeWidth={1.5} />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-cream shadow-md">
          <Play size={20} fill="currentColor" strokeWidth={0} />
        </div>
      )}
      <span className="px-6 text-xs font-medium text-ink-soft">{label}</span>
      {kind === "video" && (
        <Video className="absolute right-3 top-3 text-clay/50" size={16} />
      )}
    </div>
  );
}
