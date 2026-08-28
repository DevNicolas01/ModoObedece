import { isAdminMode, isAdminRoute } from "./adminMode";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
    _fbq?: unknown;
  }
}

const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;

// Eventos padrão do Meta Pixel disparam com fbq('track', ...); qualquer outro
// nome é tratado como evento customizado, fbq('trackCustom', ...).
const STANDARD_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Search",
  "AddToCart",
  "AddToWishlist",
  "InitiateCheckout",
  "AddPaymentInfo",
  "Purchase",
  "Lead",
  "CompleteRegistration",
]);

/**
 * Decide se o funil atual conta como tráfego real. Cobre tanto o caso "já
 * logada em /admin" (flag no localStorage) quanto a primeira visita a
 * /admin-login, antes de qualquer senha ser digitada — nesse momento a flag
 * ainda não existe, mas a rota já não deve ser contabilizada.
 */
function shouldSuppressTracking(): boolean {
  return isAdminMode() || isAdminRoute(window.location.pathname);
}

/**
 * Injeta o snippet base do Pixel (e dispara o PageView automático dele).
 * Precisa ser chamada uma única vez, no bootstrap do app, ANTES do primeiro
 * render — depois que o script carrega, o PageView já disparou sozinho e
 * não tem como "desfazer".
 */
export function bootstrapPixel(): void {
  if (shouldSuppressTracking()) {
    console.info("[pixel] Rota/modo admin — Pixel do Meta não será carregado nesta sessão.");
    return;
  }

  if (!PIXEL_ID) {
    console.warn("[pixel] VITE_META_PIXEL_ID não configurado — Pixel não será carregado.");
    return;
  }

  if (!window.fbq) {
    /* eslint-disable */
    (function (f: any, b: Document, e: string, v: string) {
      if (f.fbq) return;
      const n: any = (f.fbq = function (...args: unknown[]) {
        n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
      });
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      const t = b.createElement(e) as HTMLScriptElement;
      t.async = true;
      t.src = v;
      const s = b.getElementsByTagName(e)[0];
      s.parentNode?.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
  }

  window.fbq?.("init", PIXEL_ID);
  window.fbq?.("track", "PageView");
}

/**
 * Chokepoint único para qualquer disparo de evento do Pixel. Nunca chamar
 * window.fbq diretamente fora daqui — assim a checagem de modo admin fica
 * garantida em um só lugar.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>): void {
  if (shouldSuppressTracking()) {
    console.info(`[pixel] (modo admin, não disparado) ${eventName}`, params ?? {});
    return;
  }

  if (typeof window.fbq !== "function") {
    console.warn(`[pixel] fbq indisponível — evento "${eventName}" não disparado.`);
    return;
  }

  const method = STANDARD_EVENTS.has(eventName) ? "track" : "trackCustom";
  window.fbq(method, eventName, params);
}
