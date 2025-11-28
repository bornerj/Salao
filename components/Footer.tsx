import React from 'react';
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  return (
    <footer id="footer" className="bg-black py-16 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* Brand & Social */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-serif text-3xl text-white mb-4">JLR <span className="text-tiffany">.</span></h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
              Elevando o padrão de beleza com sofisticação e cuidado personalizado. Sua melhor versão começa aqui.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:border-tiffany hover:text-tiffany transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:border-tiffany hover:text-tiffany transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Contacts */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-serif text-lg mb-6 tracking-widest uppercase text-xs text-tiffany font-bold">Contatos</h4>
            
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 group">
                <div className="p-2 border border-gray-800 rounded-full group-hover:border-tiffany transition">
                  <Phone size={16} className="text-tiffany" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1">Whatsapp & Fone</p>
                  <p className="text-white font-serif hover:text-tiffany transition">11 97893-5812</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-3 group">
                <div className="p-2 border border-gray-800 rounded-full group-hover:border-tiffany transition">
                   <Mail size={16} className="text-tiffany" />
                </div>
                <div className="text-sm">
                  <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1">Email Corporativo</p>
                  <p className="text-white font-serif hover:text-tiffany transition break-all">franquia@jlrbeautyhouse.com.br</p>
                </div>
              </div>
            </div>
          </div>

          {/* Addresses */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-serif text-lg mb-6 tracking-widest uppercase text-xs text-tiffany font-bold">Endereços</h4>
            
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-start gap-3">
                <MapPin size={18} className="text-tiffany flex-shrink-0 mx-auto md:mx-0 mt-1" />
                <div className="text-sm">
                   <span className="text-white font-serif block mb-1 text-base">Unidade Parque da Cidade</span>
                   <p className="text-gray-400 leading-relaxed text-xs">
                     Av. das Nações Unidas, 14401 - Torre Tarumã (Conj. 804) - Chácara Santo Antônio, SP - 04794-000
                   </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-start gap-3">
                <MapPin size={18} className="text-tiffany flex-shrink-0 mx-auto md:mx-0 mt-1" />
                <div className="text-sm">
                   <span className="text-white font-serif block mb-1 text-base">Unidade Birmann 20</span>
                   <p className="text-gray-400 leading-relaxed text-xs">
                     Av. das Nações Unidas, 17891 - Jardim Dom Bosco, SP - 04723-002
                   </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs font-light">
            &copy; {new Date().getFullYear()} JLR Beauty House. Todos os direitos reservados.
          </p>
          <button onClick={onOpenAdmin} className="text-gray-700 text-[10px] hover:text-tiffany transition tracking-widest uppercase bg-transparent border-none cursor-pointer">
            Acesso Administrativo
          </button>
        </div>
      </div>
    </footer>
  );
};