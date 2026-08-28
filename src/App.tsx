import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Hero } from "./screens/Hero";
import { QuizBlock1 } from "./screens/QuizBlock1";
import { PatternBreak1 } from "./screens/PatternBreak1";
import { QuizBlock2 } from "./screens/QuizBlock2";
import { PatternBreak2 } from "./screens/PatternBreak2";
import { QuizBlock3 } from "./screens/QuizBlock3";
import { Loading } from "./screens/Loading";
import { LeadCapture } from "./screens/LeadCapture";
import { Result } from "./screens/Result";
import { SocialProof } from "./screens/SocialProof";
import { Offer } from "./screens/Offer";
import { calculateProfile } from "./logic/profileCalculator";
import { createLead, updateLeadProfile } from "./lib/leads";
import { trackEvent } from "./lib/pixel";
import { saveLastAnswers, saveLastLead } from "./lib/lastSession";
import type { LeadInfo, QuizAnswerKey, QuizAnswers } from "./types/quiz";

type Step =
  | "hero"
  | "block1"
  | "break1"
  | "block2"
  | "break2"
  | "block3"
  | "loading"
  | "lead"
  | "result"
  | "social"
  | "offer";

export default function App() {
  const [step, setStep] = useState<Step>("hero");
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [leadInfo, setLeadInfo] = useState<LeadInfo | null>(null);
  const [leadId, setLeadId] = useState<string | null>(null);

  const profileSyncedRef = useRef(false);

  const profile = useMemo(() => calculateProfile(answers), [answers]);

  function updateAnswer(key: QuizAnswerKey, value: string) {
    setAnswers((prev) => {
      const next = { ...prev, [key]: value };
      saveLastAnswers(next);
      return next;
    });
  }

  function handleStart() {
    trackEvent("QuizStart");
    setStep("block1");
  }

  async function handleLeadSubmit(lead: LeadInfo) {
    setLeadInfo(lead);
    saveLastLead(lead);
    const id = await createLead(lead, answers);
    setLeadId(id);
    trackEvent("Lead", { content_name: lead.tipo_contato });
    setStep("result");
  }

  useEffect(() => {
    if (step === "result" && !profileSyncedRef.current) {
      profileSyncedRef.current = true;
      updateLeadProfile(leadId, profile.nome);
      trackEvent("ViewContent", { content_name: profile.nome });
    }
  }, [step, leadId, profile.nome]);

  let screen: ReactNode;

  switch (step) {
    case "hero":
      screen = <Hero onStart={handleStart} />;
      break;
    case "block1":
      screen = (
        <QuizBlock1
          answers={answers}
          onAnswer={updateAnswer}
          onComplete={() => setStep("break1")}
          onExitBack={() => setStep("hero")}
        />
      );
      break;
    case "break1":
      screen = <PatternBreak1 answers={answers} onNext={() => setStep("block2")} />;
      break;
    case "block2":
      screen = (
        <QuizBlock2
          answers={answers}
          onAnswer={updateAnswer}
          onComplete={() => setStep("break2")}
          onExitBack={() => setStep("break1")}
        />
      );
      break;
    case "break2":
      screen = <PatternBreak2 onNext={() => setStep("block3")} />;
      break;
    case "block3":
      screen = (
        <QuizBlock3
          answers={answers}
          onAnswer={updateAnswer}
          onComplete={() => setStep("loading")}
          onExitBack={() => setStep("break2")}
        />
      );
      break;
    case "loading":
      screen = <Loading onDone={() => setStep("lead")} />;
      break;
    case "lead":
      screen = <LeadCapture onSubmit={handleLeadSubmit} />;
      break;
    case "result":
      screen = (
        <Result
          profile={profile}
          nomeCrianca={leadInfo?.nome_crianca ?? ""}
          onNext={() => setStep("social")}
        />
      );
      break;
    case "social":
      screen = <SocialProof onNext={() => setStep("offer")} />;
      break;
    case "offer":
      screen = <Offer profile={profile} />;
      break;
  }

  return (
    <div className="min-h-dvh bg-cream">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {screen}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
