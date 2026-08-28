import {
  Baby,
  PersonStanding,
  Backpack,
  GraduationCap,
  Flame,
  EarOff,
  MoonStar,
  Smartphone,
  ShieldAlert,
  Zap,
  CalendarDays,
  CalendarRange,
  CalendarCheck,
  MessageSquareWarning,
  Ban,
  EyeOff,
  MessageCircle,
  XCircle,
  Droplets,
  Volume2,
  TrendingDown,
  CheckCircle2,
} from "lucide-react";
import type { QuizQuestionDef } from "../types/quiz";

export const blockOneQuestions: QuizQuestionDef[] = [
  {
    key: "idade",
    eyebrow: "Bloco 1 de 3",
    title: "Qual a idade do seu filho (ou filha)?",
    subtitle: "Isso ajuda a calibrar o resultado pra faixa etária certa.",
    type: "grid",
    options: [
      { value: "2-3", label: "2 a 3 anos", icon: Baby },
      { value: "4-5", label: "4 a 5 anos", icon: PersonStanding },
      { value: "6-7", label: "6 a 7 anos", icon: Backpack },
      { value: "8-10", label: "8 a 10 anos", icon: GraduationCap },
    ],
  },
  {
    key: "comportamento_principal",
    eyebrow: "Bloco 1 de 3",
    title: "Qual comportamento mais te preocupa hoje?",
    subtitle: "Escolha o que mais se repete no dia a dia.",
    type: "grid",
    options: [
      { value: "birra", label: "Birra", icon: Flame },
      { value: "nao_obedece", label: "Não obedece de primeira", icon: EarOff },
      { value: "briga_dormir", label: "Briga na hora de dormir", icon: MoonStar },
      { value: "vicio_tela", label: "Vício em tela", icon: Smartphone },
      { value: "teimosia", label: "Teimosia extrema", icon: ShieldAlert },
      { value: "agressividade", label: "Agressividade", icon: Zap },
    ],
  },
  {
    key: "frequencia",
    eyebrow: "Bloco 1 de 3",
    title: "Com que frequência isso acontece?",
    type: "grid",
    options: [
      { value: "todo_dia", label: "Todo dia", icon: CalendarDays },
      { value: "algumas_vezes", label: "Algumas vezes por semana", icon: CalendarRange },
      { value: "raro", label: "Raramente", icon: CalendarCheck },
    ],
  },
];

export const blockTwoQuestions: QuizQuestionDef[] = [
  {
    key: "ja_tentou",
    eyebrow: "Bloco 2 de 3",
    title: "O que você já tentou pra resolver isso?",
    subtitle: "Sem julgamento — toda mãe já tentou de tudo.",
    type: "grid",
    options: [
      { value: "grito", label: "Gritar / levantar a voz", icon: MessageSquareWarning },
      { value: "castigo", label: "Castigo / punição", icon: Ban },
      { value: "ignorar", label: "Ignorar até passar", icon: EyeOff },
      { value: "conversa", label: "Conversar e explicar", icon: MessageCircle },
      { value: "nada_funciona", label: "Nada funcionou até agora", icon: XCircle },
    ],
  },
  {
    key: "nivel_estresse",
    eyebrow: "Bloco 2 de 3",
    title: "De 1 a 5, qual seu nível de estresse com essa situação?",
    subtitle: "Seja sincera — isso também faz parte do diagnóstico.",
    type: "emoji",
    options: [
      { value: "1", label: "Tranquila", emoji: "😌" },
      { value: "2", label: "Um pouco incomodada", emoji: "🙂" },
      { value: "3", label: "Cansada", emoji: "😐" },
      { value: "4", label: "Muito estressada", emoji: "😣" },
      { value: "5", label: "No limite", emoji: "😫" },
    ],
  },
  {
    key: "reacao_correcao",
    eyebrow: "Bloco 2 de 3",
    title: "Como ele(a) reage quando é corrigido(a)?",
    type: "grid",
    options: [
      { value: "chora", label: "Chora muito", icon: Droplets },
      { value: "grita", label: "Grita de volta", icon: Volume2 },
      { value: "ignora", label: "Ignora e continua", icon: EyeOff },
      { value: "faz_pior", label: "Faz pior ainda", icon: TrendingDown },
    ],
  },
];

export const blockThreeQuestions: QuizQuestionDef[] = [
  {
    key: "qualificacao_final",
    eyebrow: "Bloco 3 de 3",
    title: "Você já tentou algum método antes e não funcionou?",
    subtitle: "Isso nos ajuda a personalizar seu plano de 21 dias.",
    type: "boolean",
    options: [
      { value: "sim", label: "Sim, já tentei", icon: CheckCircle2 },
      { value: "nao", label: "Não, essa é a primeira vez", icon: XCircle },
    ],
  },
];
