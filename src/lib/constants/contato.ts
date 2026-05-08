export const CONTATO_TIMING = {
  triggerStart: 'top 75%',
  triggerEnd: 'top 30%',
  eyebrowDuration: 0.6,
  titleLineDuration: 1.2,
  titleStagger: 0.15,
  infoBlockDuration: 0.7,
  infoBlockStagger: 0.08,
  infoDelay: 0.6,
  ctaDuration: 0.6,
  ctaStagger: 0.1,
  ctaDelay: 0.9,
} as const;

export const CONTATO_EASE = {
  reveal: 'expo.out',
  hover: 'expo.out',
} as const;

export type MegaTitleAlign = 'left' | 'indent' | 'right';

export interface MegaTitleLine {
  text: string;
  align: MegaTitleAlign;
}

export const MEGA_TITLE_LINES: readonly MegaTitleLine[] = [
  { text: 'Vem.', align: 'left' },
  { text: 'Senta.', align: 'indent' },
  { text: 'Corta.', align: 'right' },
] as const;

export interface InfoBlock {
  heading: string;
  lines: readonly string[];
  href?: string;
}

export const CONTATO_INFO: readonly InfoBlock[] = [
  {
    heading: 'Onde',
    lines: ['R. Monteiro Lobato, 145', 'Vila Massucheto · Americana · SP', 'CEP 13465-572'],
    href: 'https://www.google.com/maps/search/?api=1&query=R.+Monteiro+Lobato%2C+145%2C+Vila+Massucheto%2C+Americana+-+SP%2C+13465-572',
  },
  {
    heading: 'Quando',
    lines: ['Terça a Sexta · 9h — 20h', 'Sábado · 9h — 18h', 'Domingo · Fechado'],
  },
  {
    heading: 'Falar agora',
    lines: ['(19) 98133-5512'],
    href: 'tel:+5519981335512',
  },
] as const;

export const CONTATO_CTAS = {
  whatsapp: 'https://wa.me/5519981335512',
  agendamento: 'https://sites.appbarber.com.br/eulercortesbarbearia',
} as const;
