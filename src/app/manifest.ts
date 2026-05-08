import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Zext Barbearia',
    short_name: 'Zext',
    description: 'Barbearia premium em Americana SP',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    icons: [
      {
        src: '/Icone.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
