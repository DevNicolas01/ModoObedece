import { useSyncExternalStore } from "react";

// Router mínimo, sem dependência externa: o app tem só 3 rotas (funil
// público, /admin-login e /admin), então uma lib de roteamento completa
// seria peso desnecessário.

type Listener = () => void;
const listeners = new Set<Listener>();

function subscribe(listener: Listener): () => void {
  window.addEventListener("popstate", listener);
  listeners.add(listener);
  return () => {
    window.removeEventListener("popstate", listener);
    listeners.delete(listener);
  };
}

function getSnapshot(): string {
  return window.location.pathname;
}

export function navigate(path: string, replace = false): void {
  if (window.location.pathname === path) return;
  if (replace) {
    window.history.replaceState({}, "", path);
  } else {
    window.history.pushState({}, "", path);
  }
  listeners.forEach((listener) => listener());
}

export function usePathname(): string {
  return useSyncExternalStore(subscribe, getSnapshot);
}
