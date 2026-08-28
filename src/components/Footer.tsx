import { useState } from "react";
import { Modal } from "./Modal";
import {
  COMPANY_CNPJ_PLACEHOLDER,
  COMPANY_NAME_PLACEHOLDER,
  PRIVACY_POLICY_PARAGRAPHS,
  TERMS_OF_SERVICE_PARAGRAPHS,
} from "../data/legalCopy";

export function Footer() {
  const [openModal, setOpenModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="mt-8 border-t border-cream-dark pt-4 text-center">
      <div className="flex items-center justify-center gap-4 text-xs font-medium text-ink-soft">
        <button onClick={() => setOpenModal("privacy")} className="underline underline-offset-2">
          Política de Privacidade
        </button>
        <button onClick={() => setOpenModal("terms")} className="underline underline-offset-2">
          Termos de Uso
        </button>
      </div>

      {/* Preencher com a razão social e o CNPJ reais da empresa antes de publicar. */}
      <p className="mt-2 text-[11px] text-ink-faint">
        {COMPANY_NAME_PLACEHOLDER} · {COMPANY_CNPJ_PLACEHOLDER}
      </p>
      <p className="mt-1 text-[11px] text-ink-faint">
        © {new Date().getFullYear()} Modo Obedece. Todos os direitos reservados.
      </p>

      <Modal
        title="Política de Privacidade"
        isOpen={openModal === "privacy"}
        onClose={() => setOpenModal(null)}
      >
        {PRIVACY_POLICY_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph} className="mb-3 last:mb-0">
            {paragraph}
          </p>
        ))}
      </Modal>

      <Modal
        title="Termos de Uso"
        isOpen={openModal === "terms"}
        onClose={() => setOpenModal(null)}
      >
        {TERMS_OF_SERVICE_PARAGRAPHS.map((paragraph) => (
          <p key={paragraph} className="mb-3 last:mb-0">
            {paragraph}
          </p>
        ))}
      </Modal>
    </footer>
  );
}
