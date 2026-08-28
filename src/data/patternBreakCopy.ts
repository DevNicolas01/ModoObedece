const BEHAVIOR_LABELS: Record<string, string> = {
  birra: "as birras",
  nao_obedece: "a resistência em obedecer de primeira",
  briga_dormir: "a briga na hora de dormir",
  vicio_tela: "o apego excessivo à tela",
  teimosia: "a teimosia extrema",
  agressividade: "os momentos de agressividade",
};

const AGE_LABELS: Record<string, string> = {
  "2-3": "nessa idade",
  "4-5": "nessa fase",
  "6-7": "nessa fase escolar",
  "8-10": "nessa pré-adolescência",
};

export function buildValidationCopy(comportamento?: string, idade?: string): string {
  const comportamentoLabel = comportamento
    ? BEHAVIOR_LABELS[comportamento]
    : "isso que você está passando";
  const idadeLabel = idade ? AGE_LABELS[idade] : "nessa fase";

  return `${
    comportamentoLabel[0].toUpperCase() + comportamentoLabel.slice(1)
  } são mais comuns do que parece — 7 em cada 10 mães relatam o mesmo padrão ${idadeLabel}. Você não está fazendo nada errado.`;
}
