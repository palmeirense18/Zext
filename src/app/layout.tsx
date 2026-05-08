import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, JetBrains_Mono } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

// TODO: trocar para a URL final quando deploy estiver definido.
const SITE_URL = 'https://zext-barbearia.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Zext — Barbearia Americana | Cortes Premium em Americana SP',
    template: '%s | Zext Barbearia',
  },
  description:
    'Barbearia premium em Americana, SP. Corte, barba e relaxamento por Euler Cortes. Agende online via AppBarber. R. Monteiro Lobato, 145.',
  keywords: [
    'barbearia americana',
    'barbearia americana sp',
    'corte masculino americana',
    'euler cortes',
    'zext barbearia',
    'barba americana sp',
  ],
  authors: [{ name: 'Zext Barbearia' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Zext Barbearia',
    title: 'Zext — Barbearia Premium em Americana SP',
    description:
      'Cortes premium, barba, relaxamento. Euler Cortes — barbeiro fundador. Agende online.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Zext Barbearia — Americana SP',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zext — Barbearia Premium em Americana SP',
    description: 'Cortes premium, barba, relaxamento. Agende online.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BarberShop',
  name: 'Zext Barbearia',
  image: `${SITE_URL}/og-image.jpg`,
  '@id': SITE_URL,
  url: SITE_URL,
  telephone: '+5519981335512',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Monteiro Lobato, 145',
    addressLocality: 'Americana',
    addressRegion: 'SP',
    postalCode: '13465-572',
    addressCountry: 'BR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    // TODO: refinar com lat/long exatos do estabelecimento.
    latitude: -22.7387,
    longitude: -47.3306,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  // TODO: adicionar Instagram/Facebook URLs reais.
  sameAs: [],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorantGaramond.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning>
        <a
          href="#main-content"
          className="skip-link absolute left-4 z-[999] -top-20 bg-zinc-900 px-4 py-2 text-sm text-white transition-all focus:top-4"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD precisa ser injetado como script type=application/ld+json
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
