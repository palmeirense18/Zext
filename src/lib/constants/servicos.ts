export const SERVICOS_TIMING = {
  triggerStart: 'top 75%',
  triggerEnd: 'top 30%',
  eyebrowDuration: 0.6,
  titleLineDuration: 1.0,
  titleStagger: 0.1,
  bodyDuration: 0.8,
  bodyWordStagger: 0.04,
  bodyDelay: 0.5,
  cardDuration: 0.6,
  cardDelay: 0.3,
  itemStagger: 0.08,
  itemDuration: 0.6,
  underlineDuration: 0.5,
} as const;

export const SERVICOS_EASE = {
  reveal: 'expo.out',
  hover: 'expo.out',
  underline: 'expo.out',
} as const;

export interface ServicoData {
  num: string;
  nome: string;
  descricao: string;
  duracao: string;
  preco: string;
}

export const SERVICOS_DATA: readonly ServicoData[] = [
  {
    num: '01',
    nome: 'Corte Clássico',
    descricao:
      'Personalizado com tesoura e máquina, finalizado com produtos exclusivos selecionados pelo perfil capilar.',
    duracao: '45 MIN',
    preco: 'R$ 80',
  },
  {
    num: '02',
    nome: 'Barba Tradicional',
    descricao:
      'Modelagem completa com toalha quente, navalha de fio e óleos hidratantes para acabamento profundo.',
    duracao: '40 MIN',
    preco: 'R$ 60',
  },
  {
    num: '03',
    nome: 'Corte + Barba',
    descricao:
      'Combo completo com finalização premium e atenção integral. O ritual completo em uma sessão.',
    duracao: '1H 20 MIN',
    preco: 'R$ 120',
  },
  {
    num: '04',
    nome: 'Design de Sobrancelha',
    descricao: 'Modelagem com pinça e navalha respeitando o traço natural e o formato do rosto.',
    duracao: '15 MIN',
    preco: 'R$ 30',
  },
  {
    num: '05',
    nome: 'Pigmentação',
    descricao: 'Camuflagem de fios brancos ou correção de falhas com produto de longa duração.',
    duracao: '50 MIN',
    preco: 'R$ 90',
  },
  {
    num: '06',
    nome: 'Tratamento Capilar',
    descricao:
      'Hidratação profunda e relaxamento com produtos selecionados — ideal para fios cansados.',
    duracao: '40 MIN',
    preco: 'R$ 70',
  },
] as const;
