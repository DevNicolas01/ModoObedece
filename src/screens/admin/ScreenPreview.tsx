import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { QuestionPreview } from "../../components/QuestionPreview";
import { Hero } from "../Hero";
import { PatternBreak1 } from "../PatternBreak1";
import { PatternBreak2 } from "../PatternBreak2";
import { Loading } from "../Loading";
import { LeadCapture } from "../LeadCapture";
import { Result } from "../Result";
import { SocialProof } from "../SocialProof";
import { Offer } from "../Offer";
import { blockOneQuestions, blockTwoQuestions, blockThreeQuestions } from "../../data/quizQuestions";
import { MOCK_LEAD } from "../../data/mockData";
import { calculateProfile } from "../../logic/profileCalculator";
import type { QuizAnswers } from "../../types/quiz";
import type { StepId } from "./stepList";

interface ScreenPreviewProps {
  stepId: StepId;
  answers: QuizAnswers;
  nomeCrianca?: string;
  onExit: () => void;
}

const BLOCK1_RANGE: [number, number] = [4, 30];
const BLOCK2_RANGE: [number, number] = [30, 65];
const BLOCK3_RANGE: [number, number] = [65, 100];

function progressFor([start, end]: [number, number], index: number, total: number) {
  return start + (index / total) * (end - start);
}

function noop() {
  console.info("[admin-preview] Ação desativada — isto é uma prévia isolada.");
}

export function ScreenPreview({ stepId, answers, nomeCrianca, onExit }: ScreenPreviewProps) {
  const profile = calculateProfile(answers);

  let content: ReactNode;

  switch (stepId) {
    case "hero":
      content = <Hero onStart={noop} />;
      break;
    case "q-idade":
      content = (
        <QuestionPreview
          question={blockOneQuestions[0]}
          progress={progressFor(BLOCK1_RANGE, 0, blockOneQuestions.length)}
          questionNumber={1}
          totalQuestions={blockOneQuestions.length}
        />
      );
      break;
    case "q-comportamento":
      content = (
        <QuestionPreview
          question={blockOneQuestions[1]}
          progress={progressFor(BLOCK1_RANGE, 1, blockOneQuestions.length)}
          questionNumber={2}
          totalQuestions={blockOneQuestions.length}
        />
      );
      break;
    case "q-frequencia":
      content = (
        <QuestionPreview
          question={blockOneQuestions[2]}
          progress={progressFor(BLOCK1_RANGE, 2, blockOneQuestions.length)}
          questionNumber={3}
          totalQuestions={blockOneQuestions.length}
        />
      );
      break;
    case "break1":
      content = <PatternBreak1 answers={answers} onNext={noop} />;
      break;
    case "q-ja-tentou":
      content = (
        <QuestionPreview
          question={blockTwoQuestions[0]}
          progress={progressFor(BLOCK2_RANGE, 0, blockTwoQuestions.length)}
          questionNumber={1}
          totalQuestions={blockTwoQuestions.length}
        />
      );
      break;
    case "q-estresse":
      content = (
        <QuestionPreview
          question={blockTwoQuestions[1]}
          progress={progressFor(BLOCK2_RANGE, 1, blockTwoQuestions.length)}
          questionNumber={2}
          totalQuestions={blockTwoQuestions.length}
        />
      );
      break;
    case "q-reacao":
      content = (
        <QuestionPreview
          question={blockTwoQuestions[2]}
          progress={progressFor(BLOCK2_RANGE, 2, blockTwoQuestions.length)}
          questionNumber={3}
          totalQuestions={blockTwoQuestions.length}
        />
      );
      break;
    case "break2":
      content = <PatternBreak2 onNext={noop} />;
      break;
    case "q-qualificacao":
      content = (
        <QuestionPreview
          question={blockThreeQuestions[0]}
          progress={progressFor(BLOCK3_RANGE, 0, blockThreeQuestions.length)}
          questionNumber={1}
          totalQuestions={blockThreeQuestions.length}
        />
      );
      break;
    case "loading":
      content = <Loading onDone={noop} />;
      break;
    case "lead":
      content = (
        <LeadCapture
          onSubmit={() => {
            console.info(
              "[admin-preview] Envio desativado nesta prévia — nenhum lead é salvo no Firestore."
            );
          }}
        />
      );
      break;
    case "result":
      content = (
        <Result
          profile={profile}
          nomeCrianca={nomeCrianca ?? MOCK_LEAD.nome_crianca}
          onNext={noop}
        />
      );
      break;
    case "social":
      content = <SocialProof onNext={noop} />;
      break;
    case "offer":
      content = <Offer profile={profile} />;
      break;
  }

  return (
    <div className="relative">
      <button
        onClick={onExit}
        className="fixed left-3 top-3 z-50 flex items-center gap-1.5 rounded-full border border-ink/10 bg-ink px-3 py-2 text-xs font-semibold text-cream shadow-lg"
      >
        <ArrowLeft size={14} /> Admin
      </button>
      {content}
    </div>
  );
}
