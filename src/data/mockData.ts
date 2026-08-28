import type { LeadInfo, ProfileId, QuizAnswers } from "../types/quiz";

export const MOCK_LEAD: LeadInfo = {
  nome_crianca: "Sofia",
  contato: "11999998888",
  tipo_contato: "whatsapp",
};

export const PROFILE_LABELS: Record<ProfileId, string> = {
  testando_limites: "Modo Testando Limites",
  sobrecarga_emocional: "Modo Sobrecarga Emocional",
  rotina_quebrada: "Modo Rotina Quebrada",
  atencao_buscada: "Modo Atenção Buscada",
};

// Um conjunto de respostas por perfil, escolhido pra que calculateProfile()
// realmente resolva pro perfil correspondente — permite revisar os 4
// resultados possíveis sem precisar responder o quiz de verdade 4 vezes.
export const MOCK_ANSWER_PRESETS: Record<ProfileId, QuizAnswers> = {
  testando_limites: {
    idade: "4-5",
    comportamento_principal: "teimosia",
    frequencia: "todo_dia",
    ja_tentou: "conversa",
    nivel_estresse: "3",
    reacao_correcao: "faz_pior",
    qualificacao_final: "sim",
  },
  sobrecarga_emocional: {
    idade: "6-7",
    comportamento_principal: "agressividade",
    frequencia: "algumas_vezes",
    ja_tentou: "grito",
    nivel_estresse: "5",
    reacao_correcao: "chora",
    qualificacao_final: "sim",
  },
  rotina_quebrada: {
    idade: "2-3",
    comportamento_principal: "briga_dormir",
    frequencia: "todo_dia",
    ja_tentou: "nada_funciona",
    nivel_estresse: "4",
    reacao_correcao: "ignora",
    qualificacao_final: "nao",
  },
  atencao_buscada: {
    idade: "8-10",
    comportamento_principal: "vicio_tela",
    frequencia: "algumas_vezes",
    ja_tentou: "ignorar",
    nivel_estresse: "3",
    reacao_correcao: "ignora",
    qualificacao_final: "nao",
  },
};
