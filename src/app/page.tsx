import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { Servicos } from '@/components/sections/Servicos';
import { Sobre } from '@/components/sections/Sobre';
import { Trabalhos } from '@/components/sections/Trabalhos';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Trabalhos />
      </main>
    </>
  );
}
