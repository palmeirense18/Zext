import { AfterHero } from '@/components/sections/AfterHero';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <AfterHero />
    </main>
  );
}
