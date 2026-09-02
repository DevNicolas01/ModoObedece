import { useState } from "react";
import { Check, Loader2, Lock, Mail, MessageCircle } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { PrimaryButton } from "../components/PrimaryButton";
import { formatPhone } from "../lib/formatPhone";
import type { LeadInfo, TipoContato } from "../types/quiz";

interface LeadCaptureProps {
  onSubmit: (lead: LeadInfo) => Promise<void> | void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LeadCapture({ onSubmit }: LeadCaptureProps) {
  const [nomeCrianca, setNomeCrianca] = useState("");
  const [contato, setContato] = useState("");
  const [tipoContato, setTipoContato] = useState<TipoContato>("whatsapp");
  const [consentimento, setConsentimento] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contatoValido =
    tipoContato === "email"
      ? EMAIL_REGEX.test(contato.trim())
      : contato.replace(/\D/g, "").length >= 10;

  const isValid = nomeCrianca.trim().length >= 2 && contatoValido && consentimento;

  async function handleSubmit() {
    if (!isValid || isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onSubmit({
        nome_crianca: nomeCrianca.trim(),
        contato: contato.trim(),
        tipo_contato: tipoContato,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScreenShell className="flex-1 justify-center gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold leading-snug text-ink">
          Seu Modo está pronto! 🎉
        </h2>
        <p className="mt-2 text-sm text-ink-soft">Pra onde enviamos o resultado?</p>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            Nome da criança
          </label>
          <input
            type="text"
            value={nomeCrianca}
            onChange={(e) => setNomeCrianca(e.target.value)}
            placeholder="Ex: Sofia"
            className="w-full rounded-xl border-2 border-cream-dark bg-white/70 px-4 py-3 text-ink outline-none transition-colors focus:border-terracotta"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setTipoContato("whatsapp");
              setContato("");
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 py-2 text-sm font-medium transition-colors ${
              tipoContato === "whatsapp"
                ? "border-terracotta bg-blush/60 text-terracotta"
                : "border-cream-dark text-ink-soft"
            }`}
          >
            <MessageCircle size={16} /> WhatsApp
          </button>
          <button
            onClick={() => {
              setTipoContato("email");
              setContato("");
            }}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 py-2 text-sm font-medium transition-colors ${
              tipoContato === "email"
                ? "border-terracotta bg-blush/60 text-terracotta"
                : "border-cream-dark text-ink-soft"
            }`}
          >
            <Mail size={16} /> E-mail
          </button>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">
            {tipoContato === "whatsapp" ? "WhatsApp (com DDD)" : "Seu melhor e-mail"}
          </label>
          <input
            type={tipoContato === "whatsapp" ? "tel" : "email"}
            inputMode={tipoContato === "whatsapp" ? "numeric" : "email"}
            value={contato}
            onChange={(e) =>
              setContato(
                tipoContato === "whatsapp" ? formatPhone(e.target.value) : e.target.value
              )
            }
            placeholder={tipoContato === "whatsapp" ? "(11) 91234-5678" : "voce@email.com"}
            className="w-full rounded-xl border-2 border-cream-dark bg-white/70 px-4 py-3 text-ink outline-none transition-colors focus:border-terracotta"
          />
        </div>

        <button
          type="button"
          onClick={() => setConsentimento((prev) => !prev)}
          className="flex items-start gap-2.5 text-left"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
              consentimento
                ? "border-terracotta bg-terracotta text-cream"
                : "border-cream-dark bg-white/70"
            }`}
          >
            {consentimento && <Check size={13} strokeWidth={3} />}
          </span>
          <span className="text-xs leading-relaxed text-ink-soft">
            Autorizo receber o resultado e comunicações sobre o EducaKids pelo{" "}
            {tipoContato === "whatsapp" ? "WhatsApp" : "e-mail"} informado acima.
          </span>
        </button>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-xs text-ink-faint">
        <Lock size={12} />
        <span>Resultado disponível só nesta sessão</span>
      </div>

      <PrimaryButton onClick={handleSubmit} disabled={!isValid || isSubmitting}>
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <Loader2 size={18} className="animate-spin" /> Enviando...
          </span>
        ) : (
          "Revelar meu resultado"
        )}
      </PrimaryButton>
    </ScreenShell>
  );
}
