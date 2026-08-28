import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  showArrow?: boolean;
  variant?: "solid" | "outline";
}

export function PrimaryButton({
  children,
  showArrow = true,
  variant = "solid",
  className = "",
  disabled,
  ...rest
}: PrimaryButtonProps) {
  const base =
    "w-full flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold tracking-tight transition-all duration-150 active:scale-[0.98] disabled:opacity-40 disabled:active:scale-100";
  const solid =
    "bg-terracotta text-cream shadow-lg shadow-terracotta/25 hover:bg-terracotta-dark";
  const outline =
    "bg-transparent border-2 border-terracotta text-terracotta hover:bg-terracotta/10";

  return (
    <button
      className={`${base} ${variant === "solid" ? solid : outline} ${className}`}
      disabled={disabled}
      {...rest}
    >
      <span>{children}</span>
      {showArrow && <ArrowRight size={20} strokeWidth={2.5} />}
    </button>
  );
}
