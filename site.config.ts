// Configuração única do site (padrão UC Site Kit).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.

export const site = {
  slug: "lu-cortinas", // igual ao slug na tabela public.sites do Supabase
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lucortinasepersianas.com.br",
  nome: "Lu Ateliê",
  nomeCompleto: "Lu Ateliê Cortinas e Persianas",
  cidade: "Porto Velho",
  uf: "RO",
  instagram: "https://www.instagram.com/lu.cortinasepersianas/",
  instagramHandle: "@lu.cortinasepersianas",
  whatsapp: "5569992550393",
  whatsappExibicao: "(69) 99255-0393",
  mensagemPadrao: "Olá, Lu! Vim pelo site e gostaria de um orçamento.",

  seo: {
    titulo: "Cortinas e persianas sob medida em Porto Velho | Lu Ateliê",
    descricao:
      "Cortinas em linho, voil e blackout e persianas sob medida em Porto Velho. Projeto, confecção e instalação. Peça seu orçamento pelo WhatsApp.",
    imagem: "/fotos/sala-estar-pe-direito-alto.jpg",
  },

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KRVDF49H", // GA4, Google Ads e Meta Pixel entram como tags dentro do GTM
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;

export type Foto = { src: string; alt: string; w: number; h: number };

export const fotos = {
  hero: { src: "/fotos/sala-estar-pe-direito-alto.jpg", alt: "Sala de estar com pé-direito alto e cortina de voil bege do teto ao chão", w: 1030, h: 1280 },
  voil: { src: "/fotos/voil-branco-pe-direito-duplo.jpg", alt: "Cortina de voil branco em parede de pé-direito duplo", w: 720, h: 1280 },
  blackout: { src: "/fotos/blackout-quarto-sanca-led.jpg", alt: "Cortina blackout cinza em quarto com sanca iluminada", w: 900, h: 1600 },
  duasCamadas: { src: "/fotos/sala-jantar-duas-camadas.jpg", alt: "Sala de jantar com cortina em duas camadas, voil e blackout", w: 960, h: 1280 },
  tetoChao1: { src: "/fotos/sala-integrada-pe-direito-duplo.jpg", alt: "Sala integrada com cortina de voil em pé-direito duplo", w: 982, h: 1190 },
  tetoChao2: { src: "/fotos/parede-inteira-sala-ampla.jpg", alt: "Cortina cobrindo a parede inteira de uma sala ampla com iluminação embutida", w: 1280, h: 960 },
} satisfies Record<string, Foto>;

export const galeria: Foto[] = [
  { src: "/fotos/quarto-voil-branco.jpg", alt: "Quarto com cortina de voil branco e pendentes ao lado da cama", w: 1076, h: 1280 },
  { src: "/fotos/linho-claro-escritorio.jpg", alt: "Cortina de linho claro em escritório com forro de madeira", w: 1600, h: 1200 },
  { src: "/fotos/linho-hall-escada.jpg", alt: "Cortina de linho no hall da escada com arranjo de flores secas", w: 960, h: 1280 },
  { src: "/fotos/sala-tv-painel-madeira.jpg", alt: "Sala de TV com painel de madeira e cortina taupe com luz embutida", w: 960, h: 1280 },
  { src: "/fotos/voil-e-blackout-sala-bege.jpg", alt: "Sala com cortina de voil à frente e blackout bege ao fundo", w: 960, h: 1280 },
  { src: "/fotos/linho-cinza-sala-sanca-led.jpg", alt: "Cortina de linho cinza em sala com sanca de LED", w: 960, h: 1280 },
  { src: "/fotos/cinza-parede-inteira.jpg", alt: "Cortina cinza ocupando a parede inteira do ambiente", w: 1200, h: 1600 },
  { src: "/fotos/cinza-escada-sanca-led.jpg", alt: "Cortina cinza ao lado da escada, com sanca iluminada", w: 796, h: 1280 },
  { src: "/fotos/canto-janela-forro-madeira.jpg", alt: "Cortina de voil contornando o canto de duas janelas sob forro de madeira", w: 720, h: 1280 },
];

// Ordenado do mais claro ao mais escuro: a seção mostra essa escala.
export const efeitosDeLuz = [
  {
    titulo: "Luz filtrada",
    produto: "Voil e linho",
    texto: "Suavizam a claridade e mantêm a vista. Para salas e ambientes de convivência.",
    foto: "voil" as const,
  },
  {
    titulo: "Dia claro, noite reservada",
    produto: "Duas camadas",
    texto: "Voil na frente e blackout atrás, no mesmo trilho. Você escolhe a camada conforme a hora.",
    foto: "duasCamadas" as const,
  },
  {
    titulo: "Controle fino da luz",
    produto: "Persianas",
    texto: "Regulagem precisa e manutenção simples. Para escritórios, cozinhas e janelas menores.",
    foto: null,
  },
  {
    titulo: "Escuro para dormir",
    produto: "Blackout",
    texto: "Bloqueia a entrada de luz no quarto. Bem instalado, sem frestas nas laterais.",
    foto: "blackout" as const,
  },
];

export const processo = [
  { titulo: "Conversa pelo WhatsApp", texto: "Você manda fotos do ambiente e conta o que espera da luz e do estilo." },
  { titulo: "Visita no local", texto: "A Lu vai até você para tirar as medidas e apresentar tecidos e modelos no próprio ambiente." },
  { titulo: "Confecção sob medida", texto: "Cada peça é feita para a sua janela, com o caimento definido no projeto." },
  { titulo: "Instalação", texto: "Trilhos, varões ou persianas instalados e ajustados no local." },
];

export const perguntas = [
  {
    p: "Preciso ter as medidas antes de pedir orçamento?",
    r: "Não. Fotos do ambiente e medidas aproximadas já ajudam a indicar opções. As medidas exatas são tiradas pela Lu na visita, quando ela também apresenta os tecidos.",
  },
  {
    p: "O blackout deixa o quarto totalmente escuro?",
    r: "O tecido blackout bloqueia a passagem de luz. O quanto o quarto escurece depende também da instalação: altura, quanto a cortina passa da janela e as frestas laterais. Isso é definido no projeto.",
  },
  {
    p: "Dá para combinar cortina e persiana no mesmo ambiente?",
    r: "Sim. É comum usar persiana para o controle de luz no dia a dia e uma cortina de tecido para acabamento e aconchego.",
  },
];
