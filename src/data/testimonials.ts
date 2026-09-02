export interface Testimonial {
  id: string;
  name: string;
  childAge: string;
  text: string;
  stars: number;
  isVideo?: boolean;
  videoSrc?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Camila R.",
    childAge: "mãe de menino, 4 anos",
    text: "Em 3 dias já vi diferença nas birras na hora de dormir. Achei que era só mais uma promessa, mas o plano é bem específico.",
    stars: 5,
    isVideo: true,
    videoSrc: "/depoimento1.mp4",
  },
  {
    id: "t2",
    name: "Fernanda S.",
    childAge: "mãe de menina, 6 anos",
    text: "Descobrir o Modo dela mudou a forma como eu reagia. Parei de gritar e ela parou de me testar tanto.",
    stars: 5,
  },
  {
    id: "t3",
    name: "Juliana P.",
    childAge: "mãe de menino, 3 anos",
    text: "O diagnóstico foi certeiro. Bati o olho e pensei 'é exatamente isso que acontece aqui em casa'.",
    stars: 5,
  },
  {
    id: "t4",
    name: "Aline M.",
    childAge: "mãe de menina, 8 anos",
    text: "Já tinha tentado de tudo. O que mudou foi entender o porquê por trás do comportamento, não só a reação.",
    stars: 4,
  },
  {
    id: "t5",
    name: "Bianca T.",
    childAge: "mãe de menino, 5 anos",
    text: "Simples de aplicar mesmo com a rotina corrida. Recomendo pra qualquer mãe exausta como eu estava.",
    stars: 5,
  },
];
