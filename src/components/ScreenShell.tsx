import type { ReactNode } from "react";
import { Footer } from "./Footer";

interface ScreenShellProps {
  children: ReactNode;
  className?: string;
  withTopPadding?: boolean;
  hideFooter?: boolean;
}

/** Container mobile-first centralizado, usado por todas as telas do funil. */
export function ScreenShell({
  children,
  className = "",
  withTopPadding = false,
  hideFooter = false,
}: ScreenShellProps) {
  return (
    <div
      className={`mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-8 ${
        withTopPadding ? "pt-20" : "pt-8"
      } ${className}`}
    >
      {children}
      {!hideFooter && <Footer />}
    </div>
  );
}
