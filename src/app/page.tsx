import { Contato } from '@/components/sections/Contato';
import { BarberPoleDivider } from '@/components/sections/dividers/BarberPoleDivider';
import { Footer } from '@/components/sections/Footer';
import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Servicos } from '@/components/sections/Servicos';
import { Sobre } from '@/components/sections/Sobre';
import { Trabalhos } from '@/components/sections/Trabalhos';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Sobre />
        <Servicos />
        <BarberPoleDivider />
        <Trabalhos />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
