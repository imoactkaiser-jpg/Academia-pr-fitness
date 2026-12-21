export const GYM_INFO = {
  name: 'Academia Pró Fitness',
  shortName: 'Pró Fitness',
  address: 'Av. Agenor Luiz Thomé - Centro, Guaçuí - ES, 29560-000',
  street: 'Av. Agenor Luiz Thomé - Centro',
  cityState: 'Guaçuí - ES',
  zipCode: '29560-000',
  phoneRaw: '5528999312947',
  phoneDisplay: '(28) 99931-2947',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Agenor+Luiz+Thom%C3%A9+-+Centro,+Gua%C3%A7u%C3%AD+-+ES,+29560-000',
  hours: [
    { label: 'Segunda a sexta', value: '05h30 às 22h00' },
    { label: 'Sábado', value: '07h00 às 11h00' },
    { label: 'Domingo', value: 'Fechado' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${GYM_INFO.phoneRaw}?text=${encoded}`;
}

export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Vim pelo site da Academia Pró Fitness e gostaria de conhecer os planos e agendar uma aula experimental.';

export interface ModalityItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  accent: 'emerald' | 'blue';
  featured?: boolean;
  whatsappMessage: string;
}

export const MODALITIES: ModalityItem[] = [
  {
    id: 'musculacao',
    number: '01',
    title: 'Musculação de Alta Performance',
    subtitle: 'Hipertrofia, força e definição',
    description:
      'Equipamentos modernos com biomecânica precisa, área completa de pesos livres e racks olímpicos para treinos seguros do iniciante ao avançado.',
    highlights: [
      'Aparelhos revisionados e bem espaçados',
      'Área dedicada para pesos livres e agachamento',
      'Fichas atualizadas conforme sua evolução',
    ],
    image: '/src/assets/images/modality_strength_1797855317154.jpg',
    imageAlt: 'Área de musculação com halteres, barras olímpicas e racks da Academia Pró Fitness',
    accent: 'emerald',
    featured: true,
    whatsappMessage:
      'Olá! Tenho interesse na musculação da Academia Pró Fitness e gostaria de saber sobre planos e horários.',
  },
  {
    id: 'funcional',
    number: '02',
    title: 'Treinamento Funcional',
    subtitle: 'Condicionamento e mobilidade',
    description:
      'Espaço amplo com pista dedicada, kettlebells, corda naval, caixas pliométricas e bolas medicinais para desenvolver resistência, agilidade e core.',
    highlights: [
      'Pista funcional com piso emborrachado',
      'Exercícios adaptados ao seu nível atual',
      'Foco em gasto calórico e postura',
    ],
    image: '/src/assets/images/modality_functional_1797855317021.jpg',
    imageAlt: 'Área de treinamento funcional com pista, kettlebells e caixas pliométricas',
    accent: 'blue',
    whatsappMessage:
      'Olá! Quero saber como funciona o treinamento funcional na Academia Pró Fitness.',
  },
  {
    id: 'cardio',
    number: '03',
    title: 'Cardio e Emagrecimento',
    subtitle: 'Saúde cardiovascular e fôlego',
    description:
      'Esteiras, elípticos e bikes posicionados em ambiente amplo e ventilado com iluminação natural para treinos aeróbicos constantes e confortáveis.',
    highlights: [
      'Equipamentos modernos sem fila de espera',
      'Ambiente iluminado e climatizado',
      'Protocolos integrados com sua musculação',
    ],
    image: '/src/assets/images/modality_cardio_1797855317982.jpg',
    imageAlt: 'Setor de cardio com esteiras, elípticos e bicicletas ergométricas junto a grandes janelas',
    accent: 'blue',
    whatsappMessage:
      'Olá! Gostaria de informações sobre os planos para cardio e emagrecimento na Academia Pró Fitness.',
  },
  {
    id: 'acompanhamento',
    number: '04',
    title: 'Acompanhamento Profissional',
    subtitle: 'Orientação presente na sala',
    description:
      'Equipe de professores formados e atuantes durante todo o horário de funcionamento para corrigir execuções, ajustar cargas e acelerar resultados com segurança.',
    highlights: [
      'Avaliação inicial e definição de metas reais',
      'Correção postural durante os treinos',
      'Suporte direto para iniciantes e retorno aos treinos',
    ],
    image: '/src/assets/images/gym_coaching_1797855317997.jpg',
    imageAlt: 'Professora orientando aluno na execução correta de exercício com halteres',
    accent: 'emerald',
    featured: true,
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação e conversar com a equipe da Academia Pró Fitness.',
  },
];

export type GalleryCategory = 'todas' | 'musculacao' | 'cardio-funcional' | 'ambiente';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'todas'>;
  categoryLabel: string;
  src: string;
  alt: string;
  span?: 'wide' | 'normal';
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'todas', label: 'Todas as fotos' },
  { id: 'musculacao', label: 'Musculação' },
  { id: 'cardio-funcional', label: 'Cardio e Funcional' },
  { id: 'ambiente', label: 'Ambiente e Equipe' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'salao-principal',
    title: 'Salão principal de treino',
    caption:
      'Ampla circulação entre aparelhos, piso de alto impacto e iluminação natural em todo o período do dia.',
    category: 'musculacao',
    categoryLabel: 'Musculação',
    src: '/src/assets/images/hero_gym_main_1797855316331.jpg',
    alt: 'Visão ampla do salão principal da Academia Pró Fitness com máquinas modernas e janelas grandes',
    span: 'wide',
  },
  {
    id: 'pesos-livres',
    title: 'Área de pesos livres e racks',
    caption:
      'Halteres organizados, barras olímpicas e gaiolas de agachamento prontas para treinos de força progressiva.',
    category: 'musculacao',
    categoryLabel: 'Musculação',
    src: '/src/assets/images/modality_strength_1797855317154.jpg',
    alt: 'Halteres alinhados, barras olímpicas e racks de agachamento no setor de pesos livres',
    span: 'normal',
  },
  {
    id: 'pista-funcional',
    title: 'Zona de treinamento funcional',
    caption:
      'Pista dedicada com kettlebells, cordas navais e caixas pliométricas para melhorar resistência e mobilidade.',
    category: 'cardio-funcional',
    categoryLabel: 'Cardio e Funcional',
    src: '/src/assets/images/modality_functional_1797855317021.jpg',
    alt: 'Pista funcional com kettlebells, cordas e caixas de salto',
    span: 'normal',
  },
  {
    id: 'setor-cardio',
    title: 'Deck de cardio panorâmico',
    caption:
      'Esteiras, elípticos e bikes voltados para luz natural, oferecendo conforto térmico e ótima experiência aeróbica.',
    category: 'cardio-funcional',
    categoryLabel: 'Cardio e Funcional',
    src: '/src/assets/images/modality_cardio_1797855317982.jpg',
    alt: 'Fileira de esteiras, elípticos e bicicletas ergométricas ao lado de janelas amplas',
    span: 'normal',
  },
  {
    id: 'acompanhamento-tecnico',
    title: 'Orientação técnica individual',
    caption:
      'Professores presentes no salão para ajustar postura, amplitude e carga conforme o objetivo de cada aluno.',
    category: 'ambiente',
    categoryLabel: 'Ambiente e Equipe',
    src: '/src/assets/images/gym_coaching_1797855317997.jpg',
    alt: 'Instrutora acompanhando aluno durante desenvolvimento com halteres',
    span: 'normal',
  },
  {
    id: 'recepcao-lounge',
    title: 'Recepção e espaço de alongamento',
    caption:
      'Ambiente acolhedor e organizado para receber você com agilidade antes e depois do seu treino.',
    category: 'ambiente',
    categoryLabel: 'Ambiente e Equipe',
    src: '/src/assets/images/gym_lounge_1797855318029.jpg',
    alt: 'Recepção moderna com balcão em pedra, detalhes em madeira e área de alongamento com vista para o salão',
    span: 'wide',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  duration: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Mariana Oliveira',
    role: 'Aluna de musculação e cardio',
    duration: '1 ano e 4 meses de treino',
    quote:
      'Comecei sem experiência nenhuma e sempre tive receio de treinar errada. Na Pró Fitness os professores corrigem de verdade e hoje tenho uma rotina consistente e muito mais disposição.',
  },
  {
    id: 'dep-2',
    name: 'Rafael Mendes',
    role: 'Aluno de musculação',
    duration: '2 anos de treino',
    quote:
      'A organização dos equipamentos e a localização no Centro de Guaçuí fazem toda a diferença. Consigo treinar antes do trabalho com agilidade e sem perder tempo procurando aparelho.',
  },
  {
    id: 'dep-3',
    name: 'Camila Ferreira',
    role: 'Aluna de funcional e musculação',
    duration: '10 meses de treino',
    quote:
      'Ambiente limpo, moderno e muito respeitoso. Meu objetivo era emagrecer com saúde e ganhei resistência logo nos primeiros meses com o acompanhamento próximo da equipe.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Posso fazer uma aula experimental antes de me matricular?',
    answer:
      'Sim! Basta chamar nossa equipe no WhatsApp pelo número (28) 99931-2947 para agendar sua visita e conhecer a estrutura, os equipamentos e o atendimento de perto.',
  },
  {
    id: 'faq-2',
    question: 'Quais são os planos e formas de pagamento disponíveis?',
    answer:
      'Trabalhamos com opções mensais e planos recorrentes com condições especiais. Como os valores podem variar conforme a modalidade escolhida e promoções vigentes, enviamos a tabela atualizada na hora pelo WhatsApp.',
  },
  {
    id: 'faq-3',
    question: 'Nunca treinei antes. Terei acompanhamento dos professores?',
    answer:
      'Com certeza. Todo novo aluno recebe uma conversa inicial sobre objetivos e histórico, montagem de treino personalizada e orientação contínua dos nossos instrutores durante toda a rotina no salão.',
  },
  {
    id: 'faq-4',
    question: 'Quais são os horários de funcionamento da academia?',
    answer:
      'Atendemos de segunda a sexta, das 05h30 às 22h00, e aos sábados, das 07h00 às 11h00. Aos domingos, a academia permanece fechada.',
  },
  {
    id: 'faq-5',
    question: 'Onde fica a Academia Pró Fitness em Guaçuí?',
    answer:
      'Estamos localizados na Av. Agenor Luiz Thomé - Centro, Guaçuí - ES, 29560-000, em um ponto de fácil acesso para quem mora ou trabalha na região central.',
  },
  {
    id: 'faq-6',
    question: 'Como faço para renovar minha matrícula ou tirar dúvidas rápidas?',
    answer:
      'Todo o atendimento administrativo — matrícula, renovação, trancamento temporário ou dúvidas sobre treinos — pode ser resolvido de forma prática pelo nosso WhatsApp oficial.',
  },
];

export const INTEREST_OPTIONS = [
  'Agendar aula experimental',
  'Conhecer planos e valores',
  'Musculação',
  'Treinamento Funcional',
  'Cardio e Emagrecimento',
  'Outra dúvida',
];

export const TIME_OPTIONS = [
  'Manhã (05h30 às 11h00)',
  'Meio-dia (11h00 às 14h00)',
  'Tarde (14h00 às 18h00)',
  'Noite (18h00 às 22h00)',
  'Sábado (07h00 às 11h00)',
];
