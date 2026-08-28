import type { LeadInfo, QuizAnswers } from "../types/quiz";

const LAST_ANSWERS_KEY = "mo_last_quiz_answers";
const LAST_LEAD_KEY = "mo_last_lead";

// Guarda a sessão real mais recente do funil público só pra alimentar o
// "pular quiz" do admin (testar rápido com dados coerentes, sem repetir o
// questionário) — nunca é lido pelo funil público em si.

export function saveLastAnswers(answers: QuizAnswers): void {
  try {
    window.localStorage.setItem(LAST_ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // localStorage indisponível — ignora, não é crítico.
  }
}

export function getLastAnswers(): QuizAnswers | null {
  try {
    const raw = window.localStorage.getItem(LAST_ANSWERS_KEY);
    return raw ? (JSON.parse(raw) as QuizAnswers) : null;
  } catch {
    return null;
  }
}

export function saveLastLead(lead: LeadInfo): void {
  try {
    window.localStorage.setItem(LAST_LEAD_KEY, JSON.stringify(lead));
  } catch {
    // localStorage indisponível — ignora, não é crítico.
  }
}

export function getLastLead(): LeadInfo | null {
  try {
    const raw = window.localStorage.getItem(LAST_LEAD_KEY);
    return raw ? (JSON.parse(raw) as LeadInfo) : null;
  } catch {
    return null;
  }
}
