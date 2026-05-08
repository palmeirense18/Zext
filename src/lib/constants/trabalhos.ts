export const TRABALHOS_TIMING = {
  triggerStart: 'top 75%',
  triggerEnd: 'top 30%',
  eyebrowDuration: 0.6,
  titleLineDuration: 1.0,
  titleStagger: 0.1,
  bodyDuration: 0.8,
  bodyWordStagger: 0.04,
  bodyDelay: 0.5,
  cardStagger: 0.1,
  cardDuration: 0.8,
} as const;

export const TRABALHOS_EASE = {
  reveal: 'expo.out',
  hover: 'expo.out',
} as const;

export type TrabalhoTag = 'CORTE' | 'BARBA' | 'NAVALHA' | 'CONVIDADO';

export interface TrabalhoData {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  tag: TrabalhoTag;
  aspectRatio: '4/5' | '1/1' | '4/3' | '3/4';
  span: { col: number; row: number };
  objectPosition?: string;
}

export const GLYPHS: Record<TrabalhoTag, string> = {
  CORTE: '▣',
  BARBA: '◐',
  NAVALHA: '✦',
  CONVIDADO: '◇',
};

export const TRABALHOS_DATA: readonly TrabalhoData[] = [
  {
    id: 'corte-mid-fade',
    imageSrc: '/imagens-cortes/corte1.jpeg',
    imageAlt: 'Corte mid fade — Zext',
    title: 'ESTILO MID FADE',
    tag: 'CORTE',
    aspectRatio: '4/5',
    span: { col: 3, row: 2 },
    objectPosition: 'center 30%',
  },
  {
    id: 'corte-pompadour',
    imageSrc: '/imagens-cortes/corte2.jpeg',
    imageAlt: 'Pompadour texturizado',
    title: 'POMPADOUR TEXTURIZADO',
    tag: 'CORTE',
    aspectRatio: '4/3',
    span: { col: 3, row: 1 },
    objectPosition: 'center 40%',
  },
  {
    id: 'corte-barba-sculpt',
    imageSrc: '/imagens-cortes/corte3.jpeg',
    imageAlt: 'Barba sculpt',
    title: 'BARBA SCULPT',
    tag: 'BARBA',
    aspectRatio: '3/4',
    span: { col: 3, row: 1 },
    objectPosition: 'center 35%',
  },
  {
    id: 'corte-buzz-navalha',
    imageSrc: '/imagens-cortes/corte1.jpeg',
    imageAlt: 'Buzz navalhado',
    title: 'BUZZ NAVALHADO',
    tag: 'NAVALHA',
    aspectRatio: '4/3',
    span: { col: 2, row: 2 },
    objectPosition: 'center 60%',
  },
  {
    id: 'convidado-1',
    imageSrc: '/imagens-cortes/foto-corpo1.jpeg',
    imageAlt: 'Convidado especial — Zext',
    title: '[NOME DA FIGURA 1]',
    tag: 'CONVIDADO',
    aspectRatio: '3/4',
    span: { col: 2, row: 1 },
    objectPosition: 'center 30%',
  },
  {
    id: 'corte-degrade-classico',
    imageSrc: '/imagens-cortes/corte2.jpeg',
    imageAlt: 'Degradê clássico',
    title: 'DEGRADÊ CLÁSSICO',
    tag: 'CORTE',
    aspectRatio: '1/1',
    span: { col: 2, row: 1 },
    objectPosition: 'center 65%',
  },
  {
    id: 'corte-taper-social',
    imageSrc: '/imagens-cortes/corte3.jpeg',
    imageAlt: 'Taper social',
    title: 'TAPER SOCIAL',
    tag: 'CORTE',
    aspectRatio: '1/1',
    span: { col: 2, row: 1 },
    objectPosition: 'center 50%',
  },
  {
    id: 'convidado-2',
    imageSrc: '/imagens-cortes/foto-corpo2.jpeg',
    imageAlt: 'Convidado especial 2 — Zext',
    title: '[NOME DA FIGURA 2]',
    tag: 'CONVIDADO',
    aspectRatio: '3/4',
    span: { col: 2, row: 1 },
    objectPosition: 'center 40%',
  },
] as const;
