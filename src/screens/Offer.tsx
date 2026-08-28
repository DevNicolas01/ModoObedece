import { BadgePercent, Check, ShieldCheck } from "lucide-react";
import { ScreenShell } from "../components/ScreenShell";
import { MediaPlaceholder } from "../components/MediaPlaceholder";
import { Countdown } from "../components/Countdown";
import { StickyCTA } from "../components/StickyCTA";
import { Accordion } from "../components/Accordion";
import type { AccordionItem } from "../components/Accordion";
import { trackEvent } from "../lib/pixel";
import type { ProfileResult } from "../types/quiz";

interface OfferProps {
  profile: ProfileResult;
}

const INCLUDES = [
  "Plano de ação de 21 dias personalizado pro Modo do seu filho",
  "Scripts prontos do que falar em cada crise (sem grito, sem castigo)",
  "Checklist diário de rotina pra reduzir a resistência",
  "Guia de gatilhos específico pro perfil identificado no seu quiz",
  "Acesso imediato pelo celular, sem instalar nada",
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    question: "Funciona pra qualquer idade?",
    answer:
      "O plano é ajustado pela faixa etária que você informou no quiz, então as orientações já vêm calibradas pra fase do seu filho.",
  },
  {
    question: "Preciso aplicar tudo de uma vez?",
    answer:
      "Não. O plano é dividido dia a dia, em passos pequenos — leva poucos minutos por dia pra aplicar.",
  },
  {
    question: "E se eu já tentei de tudo e nada funcionou?",
    answer:
      "É exatamente pra esse caso que o plano foi feito: ele parte do padrão comportamental identificado, não de fórmulas genéricas.",
  },
  {
    question: "Como recebo o acesso?",
    answer:
      "Assim que a compra é confirmada, o acesso chega no contato que você informou no quiz.",
  },
  {
    question: "O que acontece depois dos 21 dias? Isso vira uma assinatura?",
    answer:
      "Não. A compra é um pagamento único — não existe cobrança recorrente nem renovação automática. Ao final dos 21 dias, se você quiser continuar aprofundando, poderá adquirir um novo programa separadamente, sempre por escolha sua.",
  },
];

// O link do checkout (Hotmart, Kiwify, Stripe etc.) fica em VITE_CHECKOUT_URL.
// Enquanto a variável não existir, o clique não navega pra lugar nenhum —
// só registra no console, pra não quebrar a experiência antes do gateway
// estar configurado.
function handleCheckoutClick(profileName: string) {
  trackEvent("InitiateCheckout", { value: 37, currency: "BRL", content_name: profileName });

  const checkoutUrl = import.meta.env.VITE_CHECKOUT_URL;
  if (checkoutUrl) {
    window.location.href = checkoutUrl;
  } else {
    console.info(
      "[offer] Checkout ainda não configurado — defina VITE_CHECKOUT_URL no .env."
    );
  }
}

export function Offer({ profile }: OfferProps) {
  return (
    <>
      <ScreenShell className="gap-6 pb-32 pt-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold text-sage-dark">
            Plano personalizado
          </span>
          <h1 className="mt-3 text-2xl font-semibold leading-snug text-ink">
            Seu plano de 21 dias para o{" "}
            <span className="text-terracotta">{profile.nome}</span> está pronto
          </h1>
        </div>

        {/* ESPAÇO PARA FOTO: mockup do produto — ebook/plano aberto num
            celular, em ambiente aconchegante (mesa de casa, colo etc). */}
        <MediaPlaceholder
          kind="photo"
          label="Mockup do produto (ebook/app no celular)"
          className="aspect-[4/3] w-full"
        />

        {/* ESPAÇO PARA VÍDEO: VSL curta de 2-3 min explicando o método,
            gravada em formato retrato. */}
        <MediaPlaceholder
          kind="video"
          label="VSL — vídeo explicando o método (2-3 min)"
          className="aspect-video w-full"
        />

        <div className="rounded-2xl border border-cream-dark bg-white/60 p-4">
          <h3 className="mb-3 text-sm font-semibold text-ink">O que está incluso:</h3>
          <ul className="flex flex-col gap-2.5">
            {INCLUDES.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                <Check size={16} className="mt-0.5 flex-shrink-0 text-sage-dark" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center gap-3 rounded-2xl bg-blush/50 p-5 text-center">
          <span className="flex items-center gap-1.5 rounded-full bg-terracotta px-3 py-1 text-xs font-bold text-cream">
            <BadgePercent size={14} /> 60% OFF hoje
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-lg text-ink-faint line-through">R$ 97,00</span>
            <span className="text-3xl font-bold text-ink">R$ 37,00</span>
          </div>
          <span className="text-xs text-ink-soft">pagamento único · acesso imediato</span>
          <Countdown initialSeconds={15 * 60} />
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-sage/30 bg-sage/10 p-4">
          <ShieldCheck size={28} className="flex-shrink-0 text-sage-dark" />
          <p className="text-sm text-ink-soft">
            <span className="font-semibold text-ink">Garantia de 7 dias.</span> Se
            você aplicar e não sentir diferença, devolvemos seu dinheiro.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-center text-lg font-semibold text-ink">
            Perguntas frequentes
          </h3>
          <Accordion items={FAQ_ITEMS} />
        </div>
      </ScreenShell>

      <StickyCTA onClick={() => handleCheckoutClick(profile.nome)}>
        Garantir meu plano agora
      </StickyCTA>
    </>
  );
}
