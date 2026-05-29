import { Contato } from '@/components/sections/Contato';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Servicos } from '@/components/sections/Servicos';
import { Sobre } from '@/components/sections/Sobre';
import { Trabalhos } from '@/components/sections/Trabalhos';

// Note: BarberPoleDivider was previously rendered here between Servicos and
// Trabalhos. Removed in Fix 3 because the scroll-driven scissors travel
// already acts as the visual divider at that scroll progress, and stacking
// two metaphors was crowding the composition. The component file is kept
// in src/components/sections/dividers/ in case it's reused later.
export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Sobre />
        <Servicos />
        <Trabalhos />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
