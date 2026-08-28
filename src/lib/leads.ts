import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "./firebase";
import type { LeadInfo, QuizAnswers } from "../types/quiz";

export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
}

export function getUtmParams(): UtmParams {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_content: params.get("utm_content") ?? "",
  };
}

/**
 * Cria o documento do lead assim que nome + contato são preenchidos,
 * antes de revelar o resultado — pra não perder o lead se a mãe sair.
 */
export async function createLead(
  lead: LeadInfo,
  respostas: QuizAnswers
): Promise<string | null> {
  if (!db) {
    console.error(
      "[leads] Firestore não inicializado — lead não foi salvo. Configure as variáveis VITE_FIREBASE_* no .env."
    );
    return null;
  }

  try {
    const ref = await addDoc(collection(db, "leads"), {
      nome_crianca: lead.nome_crianca,
      contato: lead.contato,
      tipo_contato: lead.tipo_contato,
      respostas_quiz: respostas,
      perfil_resultado: "",
      ...getUtmParams(),
      comprou: false,
      criado_em: serverTimestamp(),
    });
    return ref.id;
  } catch (err) {
    console.error("[leads] Erro ao salvar lead no Firestore:", err);
    return null;
  }
}

/** Atualiza o mesmo documento assim que o perfil é calculado (Tela 9). */
export async function updateLeadProfile(
  leadId: string | null,
  perfilResultado: string
): Promise<void> {
  if (!db || !leadId) return;

  try {
    await updateDoc(doc(db, "leads", leadId), { perfil_resultado: perfilResultado });
  } catch (err) {
    console.error("[leads] Erro ao atualizar perfil do lead no Firestore:", err);
  }
}
