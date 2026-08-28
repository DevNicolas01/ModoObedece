import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface StickyCTAProps {
  children: ReactNode;
  onClick?: () => void;
}

export function StickyCTA({ children, onClick }: StickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-dark bg-cream/95 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm">
      <div className="mx-auto max-w-md">
        <button
          onClick={onClick}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-6 py-4 text-base font-semibold text-cream shadow-lg shadow-terracotta/25 transition-all duration-150 active:scale-[0.98] hover:bg-terracotta-dark"
        >
          <span>{children}</span>
          <ArrowRight size={20} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
