import React from 'react';
import { X } from 'lucide-react';
import sobreImage from '@/assets/sobrenos.webp';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      
      <div className="bg-midnight-card border border-tiffany/50 shadow-[0_0_30px_rgba(10,186,181,0.15)] max-w-5xl w-full rounded-sm relative z-10 flex flex-col md:flex-row overflow-hidden animate-fade-in-up">
        
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-50 text-red-600 hover:text-red-400 hover:scale-110 transition-transform"
        >
          <X size={28} />
        </button>

        {/* Image Side */}
        <div className="w-full md:w-1/3 relative h-64 md:h-auto border-b md:border-b-0 md:border-r border-tiffany/30">
          <img 
            src={sobreImage}
            alt="Sobre a JLR Beauty" 
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.8]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-card via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-midnight-card/90 opacity-80"></div>
        </div>

        {/* Content Side */}
        <div className="w-full md:w-2/3 p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-midnight-card to-black">
          <h2 className="text-3xl md:text-4xl font-serif text-tiffany mb-6 border-l-4 border-tiffany pl-4">Nossa Essência</h2>
          
          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed font-light text-justify">
            <p>
              A <strong className="text-white">JLR Beauty House</strong> é uma marca inovadora no setor de beleza e estética, dedicada a oferecer serviços de alta qualidade que proporcionam bem-estar e autoestima aos seus clientes. Com foco na excelência e no atendimento personalizado, combinamos técnicas modernas e produtos de última geração para atender às tendências e demandas do mercado de cuidados pessoais.
            </p>
            <p>
              Nossa missão é transformar a experiência de beleza em algo acessível, acolhedor e inspirador. Buscamos impactar positivamente a vida de nossos clientes, parceiros e franqueados, criando um ambiente que valoriza a qualidade, a inovação e o compromisso com a satisfação.
            </p>
            <p>
              Estamos comprometidos em expandir nossa presença e compartilhar nosso modelo de sucesso com empreendedores que desejam fazer parte de uma rede sólida e em crescimento.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800 flex items-center justify-between">
            <span className="text-tiffany font-serif italic text-lg">Entre em contato e conheça mais!</span>
            <span className="font-serif text-2xl text-white tracking-tighter">JLR<span className="text-tiffany">.</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};