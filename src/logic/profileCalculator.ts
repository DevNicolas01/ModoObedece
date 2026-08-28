import type { ProfileId, ProfileResult, QuizAnswers } from "../types/quiz";

type ScoreMap = Record<ProfileId, number>;

const PROFILE_ORDER: ProfileId[] = [
  "testando_limites",
  "sobrecarga_emocional",
  "rotina_quebrada",
  "atencao_buscada",
];

const PROFILE_CONTENT: Record<
  ProfileId,
  Pick<ProfileResult, "nome" | "resumo" | "descricao" | "porque">
> = {
  testando_limites: {
    nome: "Modo Testando Limites",
    resumo: "Ele testa até onde pode ir — porque ainda não encontrou uma borda firme e consistente.",
    descricao:
      "Seu filho está numa fase de testar até onde as regras realmente valem. Não é manha nem má criação — é o jeito dele descobrir onde estão os limites de verdade.",
    porque:
      "Quando o limite muda de acordo com o seu cansaço ou humor, a criança aprende que insistir compensa. O cérebro dela está simplesmente coletando dados sobre o que funciona.",
  },
  sobrecarga_emocional: {
    nome: "Modo Sobrecarga Emocional",
    resumo: "Ele ainda não sabe nomear o que sente — e a birra é a válvula de escape.",
    descricao:
      "As explosões do seu filho costumam vir de um emocional que transbordou antes de ele conseguir colocar em palavras o que está sentindo.",
    porque:
      "A parte do cérebro responsável por regular emoções ainda está em construção nessa idade. Sem ajuda pra nomear o sentimento, o corpo grita o que a boca não consegue dizer.",
  },
  rotina_quebrada: {
    nome: "Modo Rotina Quebrada",
    resumo: "Sem previsibilidade, ele perde a sensação de segurança — e reage resistindo.",
    descricao:
      "Seu filho se apoia em rotina pra se sentir seguro. Quando ela varia demais (hora de dormir, tela, regras do dia a dia), a resistência aparece como forma de proteção.",
    porque:
      "Crianças nessa fase ainda não têm noção clara de tempo. A repetição é o que dá previsibilidade — e sem ela, cada mudança vira um pequeno motivo de alerta.",
  },
  atencao_buscada: {
    nome: "Modo Atenção Buscada",
    resumo: "Pra ele, atenção “negativa” ainda é melhor do que nenhuma atenção.",
    descricao:
      "O comportamento do seu filho costuma aparecer nos momentos em que ele sente que precisa reconquistar seu olhar — mesmo que isso signifique aprontar.",
    porque:
      "Na cabeça da criança, ser corrigida ainda é uma forma de conexão. Se a atenção só vem quando ela erra, o cérebro aprende a repetir o erro pra garantir esse contato.",
  },
};

function emptyScores(): ScoreMap {
  return {
    testando_limites: 0,
    sobrecarga_emocional: 0,
    rotina_quebrada: 0,
    atencao_buscada: 0,
  };
}

function add(scores: ScoreMap, id: ProfileId, points: number) {
  scores[id] += points;
}

function scoreComportamento(scores: ScoreMap, value?: string) {
  switch (value) {
    case "birra":
      add(scores, "testando_limites", 2);
      add(scores, "atencao_buscada", 1);
      break;
    case "nao_obedece":
      add(scores, "testando_limites", 2);
      break;
    case "briga_dormir":
      add(scores, "rotina_quebrada", 2);
      break;
    case "vicio_tela":
      add(scores, "rotina_quebrada", 1);
      add(scores, "atencao_buscada", 1);
      break;
    case "teimosia":
      add(scores, "testando_limites", 2);
      break;
    case "agressividade":
      add(scores, "sobrecarga_emocional", 2);
      break;
  }
}

function scoreJaTentou(scores: ScoreMap, value?: string) {
  switch (value) {
    case "grito":
    case "castigo":
      add(scores, "sobrecarga_emocional", 1);
      break;
    case "ignorar":
      add(scores, "atencao_buscada", 2);
      break;
    case "conversa":
      add(scores, "testando_limites", 1);
      break;
    case "nada_funciona":
      add(scores, "rotina_quebrada", 2);
      break;
  }
}

function scoreReacao(scores: ScoreMap, value?: string) {
  switch (value) {
    case "chora":
      add(scores, "sobrecarga_emocional", 2);
      break;
    case "grita":
      add(scores, "sobrecarga_emocional", 1);
      add(scores, "testando_limites", 1);
      break;
    case "ignora":
      add(scores, "rotina_quebrada", 1);
      add(scores, "atencao_buscada", 1);
      break;
    case "faz_pior":
      add(scores, "testando_limites", 2);
      break;
  }
}

function scoreEstresse(scores: ScoreMap, value?: string) {
  const n = Number(value ?? 0);
  if (n >= 4) add(scores, "sobrecarga_emocional", 2);
  else if (n === 3) add(scores, "sobrecarga_emocional", 1);
}

function urgencyFromFrequencia(value?: string): number {
  switch (value) {
    case "todo_dia":
      return 78;
    case "algumas_vezes":
      return 55;
    case "raro":
      return 32;
    default:
      return 50;
  }
}

function urgencyLabel(score: number): string {
  if (score >= 70) return "Alto";
  if (score >= 45) return "Moderado";
  return "Leve";
}

export function calculateProfile(answers: QuizAnswers): ProfileResult {
  const scores = emptyScores();

  scoreComportamento(scores, answers.comportamento_principal);
  scoreJaTentou(scores, answers.ja_tentou);
  scoreReacao(scores, answers.reacao_correcao);
  scoreEstresse(scores, answers.nivel_estresse);

  let winner: ProfileId = PROFILE_ORDER[0];
  let bestScore = -Infinity;
  for (const id of PROFILE_ORDER) {
    if (scores[id] > bestScore) {
      bestScore = scores[id];
      winner = id;
    }
  }

  let urgencia = urgencyFromFrequencia(answers.frequencia);
  const estresse = Number(answers.nivel_estresse ?? 0);
  urgencia = Math.min(96, urgencia + Math.max(0, estresse - 3) * 4);

  return {
    id: winner,
    urgencia,
    urgenciaLabel: urgencyLabel(urgencia),
    ...PROFILE_CONTENT[winner],
  };
}
