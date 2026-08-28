export const ADMIN_MODE_KEY = "mo_admin_mode";

/**
 * Lido de forma síncrona (inclusive fora de componentes React, no bootstrap
 * do app) porque a decisão de carregar ou não o Pixel do Meta precisa
 * acontecer antes de qualquer render — ver src/lib/pixel.ts.
 */
export function isAdminMode(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_MODE_KEY) === "true";
  } catch {
    return false;
  }
}

export function setAdminMode(active: boolean): void {
  try {
    if (active) {
      window.localStorage.setItem(ADMIN_MODE_KEY, "true");
    } else {
      window.localStorage.removeItem(ADMIN_MODE_KEY);
    }
  } catch {
    // localStorage indisponível (modo privado etc.) — segue sem persistir.
  }
}

/** Rotas /admin e /admin-login nunca devem ser tratadas como tráfego real. */
export function isAdminRoute(pathname: string): boolean {
  return pathname.startsWith("/admin");
}
