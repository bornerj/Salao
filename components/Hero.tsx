import React from 'react';
import { Button } from './ui/Button';
import logoImage from '@/assets/logo.png';

interface HeroProps {
  onOpenChat: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenChat }) => {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2036&auto=format&fit=crop" 
          alt="Luxury Salon Interior" 
          className="w-full h-full object-cover opacity-90 "
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-900/80 via-midnight-900/60 to-midnight-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-tiffany-dim to-transparent opacity-30"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <span className="block text-tiffany uppercase tracking-[0.2em] mb-4 text-sm animate-fade-in-up">
          Redefinindo a Beleza
        </span>
        
        {/* Título Principal com Logo substituindo o texto "JLR" */}
        {/* lg:-mb-32 puxa o conteúdo de baixo para cima, compensando a altura da imagem */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 md:mb-0 lg:-mb-32 leading-tight flex flex-col md:flex-row items-center justify-center gap-2 md:gap-0">
            <img 
             src={logoImage}
             alt="JLR Beauty House" 
             className="h-32 md:h-64 lg:h-[450px] w-auto object-contain drop-shadow-2xl relative z-10" 
            />
          {/* Aumentei a margem negativa (lg:-ml-36) para colar o texto na imagem */}
          <span className="mt-2 md:mt-0 md:-ml-16 lg:-ml-36 relative z-0">
            <span className="italic text-gray-400">Beauty</span> House
          </span>
        </h1>

        {/* z-20 garante que o texto fique clicável/selecionável mesmo subindo sobre a área da imagem */}
        <p className="max-w-2xl mx-auto text-gray-300 mb-10 text-lg md:text-xl font-light leading-relaxed relative z-20">
          Onde a elegância encontra o cuidado. Descubra nossos novos planos de assinatura exclusivos e mantenha sua beleza em dia, sempre.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center relative z-20">
          <Button size="lg" onClick={() => document.getElementById('plans')?.scrollIntoView({behavior: 'smooth'})}>
            Ver Planos VIP
          </Button>
          <Button variant="ghost" onClick={onOpenChat} className="text-white hover:text-tiffany border border-white/20 hover:border-tiffany">
            Agendar Horário
          </Button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-tiffany"></div>
        <span className="text-[10px] uppercase tracking-widest text-tiffany">Scroll</span>
      </div>
    </section>
  );
};