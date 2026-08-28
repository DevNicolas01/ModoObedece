import type { LucideIcon } from "lucide-react";

export interface QuizAnswers {
  idade?: string;
  comportamento_principal?: string;
  frequencia?: string;
  ja_tentou?: string;
  nivel_estresse?: string;
  reacao_correcao?: string;
  qualificacao_final?: string;
}

export type QuizAnswerKey = keyof QuizAnswers;

export interface QuizOption {
  value: string;
  label: string;
  helper?: string;
  icon?: LucideIcon;
  emoji?: string;
}

export type QuizQuestionType = "grid" | "emoji" | "boolean";

export interface QuizQuestionDef {
  key: QuizAnswerKey;
  eyebrow: string;
  title: string;
  subtitle?: string;
  type: QuizQuestionType;
  options: QuizOption[];
}

export type TipoContato = "whatsapp" | "email";

export interface LeadInfo {
  nome_crianca: string;
  contato: string;
  tipo_contato: TipoContato;
}

export type ProfileId =
  | "testando_limites"
  | "sobrecarga_emocional"
  | "rotina_quebrada"
  | "atencao_buscada";

export interface ProfileResult {
  id: ProfileId;
  nome: string;
  resumo: string;
  descricao: string;
  porque: string;
  urgencia: number;
  urgenciaLabel: string;
}
