export type StepId =
  | "hero"
  | "q-idade"
  | "q-comportamento"
  | "q-frequencia"
  | "break1"
  | "q-ja-tentou"
  | "q-estresse"
  | "q-reacao"
  | "break2"
  | "q-qualificacao"
  | "loading"
  | "lead"
  | "result"
  | "social"
  | "offer";

export interface StepListItem {
  id: StepId;
  label: string;
  group: string;
}

export const STEP_LIST: StepListItem[] = [
  { id: "hero", label: "Landing / Hero", group: "Abertura" },
  { id: "q-idade", label: "Bloco 1 · Pergunta 1 — Idade", group: "Bloco 1" },
  { id: "q-comportamento", label: "Bloco 1 · Pergunta 2 — Comportamento", group: "Bloco 1" },
  { id: "q-frequencia", label: "Bloco 1 · Pergunta 3 — Frequência", group: "Bloco 1" },
  { id: "break1", label: "Quebra de padrão 1", group: "Interstitial" },
  { id: "q-ja-tentou", label: "Bloco 2 · Pergunta 1 — Já tentou", group: "Bloco 2" },
  { id: "q-estresse", label: "Bloco 2 · Pergunta 2 — Nível de estresse", group: "Bloco 2" },
  { id: "q-reacao", label: "Bloco 2 · Pergunta 3 — Reação à correção", group: "Bloco 2" },
  { id: "break2", label: "Quebra de padrão 2", group: "Interstitial" },
  { id: "q-qualificacao", label: "Bloco 3 · Pergunta 1 — Qualificação", group: "Bloco 3" },
  { id: "loading", label: "Análise (loading)", group: "Transição" },
  { id: "lead", label: "Captura de lead", group: "Transição" },
  { id: "result", label: "Resultado / diagnóstico", group: "Conversão" },
  { id: "social", label: "Prova social", group: "Conversão" },
  { id: "offer", label: "Oferta completa (com FAQ)", group: "Conversão" },
];
