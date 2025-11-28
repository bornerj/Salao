import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
// 1. Importe a imagem no topo do arquivo
import logoImage from '@/assets/logo.png';

interface HeaderProps {
  onOpenChat: () => void;
  onOpenAbout: () => void;
  onOpenFranchise: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat, onOpenAbout, onOpenFranchise }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (action: () => void) => {
    action();
    setMobileMenuOpen(false);
  }

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-500 pointer-events-none ${
        isScrolled 
          ? 'py-2 bg-black/90 backdrop-blur-md shadow-lg border-b border-white/5' 
          : 'py-4 bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center relative h-20">
        <div className="flex items-center gap-2">
          {/* 
             Logo Image 
             pointer-events-auto: Reativa o clique na logo
             absolute: Tira a logo do fluxo para não esticar a barra nav
          */}
          <a href="#" className="hover:opacity-80 transition block pointer-events-auto absolute top-0 left-0 md:left-6 z-50">
            <img 
              src={logoImage}
              alt="JLR Beauty House" 
              className="h-24 md:h-32 w-auto object-contain drop-shadow-2xl"
            />
          </a>
        </div>

        {/* 
           Desktop Nav 
           pointer-events-auto: Reativa o clique nos botões
        */}
        <nav className="hidden md:flex items-center gap-8 pointer-events-auto ml-auto">
          <a href="#hero" className="text-xs uppercase tracking-widest text-gray-300 hover:text-tiffany font-bold transition-colors">Início</a>
          <a href="#services" className="text-xs uppercase tracking-widest text-gray-300 hover:text-tiffany font-bold transition-colors">Experiências</a>
          <button onClick={onOpenAbout} className="text-xs uppercase tracking-widest text-gray-300 hover:text-tiffany font-bold transition-colors">Sobre Nós</button>
          <button onClick={onOpenFranchise} className="text-xs uppercase tracking-widest text-gray-300 hover:text-tiffany font-bold transition-colors">Franquia</button>
          
          <button 
            onClick={onOpenChat}
            className="text-xs uppercase tracking-widest text-tiffany hover:text-white transition-colors border border-tiffany/50 rounded px-4 py-2 hover:bg-tiffany hover:border-tiffany hover:text-midnight-900 bg-black/50"
          >
            Agendar
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white pointer-events-auto ml-auto p-2 rounded hover:text-tiffany transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-midnight-900 border-b border-gray-800 p-8 flex flex-col gap-6 items-center shadow-2xl pointer-events-auto">
          <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 text-sm tracking-[0.2em] uppercase hover:text-tiffany">Início</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 text-sm tracking-[0.2em] uppercase hover:text-tiffany">Experiências</a>
          <button onClick={() => handleNavClick(onOpenAbout)} className="text-gray-300 text-sm tracking-[0.2em] uppercase hover:text-tiffany">Sobre Nós</button>
          <button onClick={() => handleNavClick(onOpenFranchise)} className="text-gray-300 text-sm tracking-[0.2em] uppercase hover:text-tiffany">Franquia</button>
          <div className="w-10 h-px bg-gray-800 my-2"></div>
          <button 
            onClick={() => handleNavClick(onOpenChat)}
            className="text-tiffany text-lg font-serif italic"
          >
            Agendamento Online
          </button>
        </div>
      )}
    </header>
  );
};