import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { jlrApi } from '../services/api';

interface FranchiseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FranchiseModal: React.FC<FranchiseModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ nome: '', telefone: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await jlrApi.saveLead({
        action: 'sendContact', // Matches the backend expectation
        ...formData
      });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFormData({ nome: '', telefone: '', email: '' });
        onClose();
      }, 3000);
    } catch (err) {
      alert("Houve um erro ao enviar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="bg-midnight-card border border-tiffany shadow-[0_0_40px_rgba(10,186,181,0.2)] max-w-sm w-full rounded-lg relative z-10 animate-fade-in p-0 overflow-hidden">
        
        <button 
          onClick={onClose} 
          className="absolute top-3 right-3 z-50 text-red-500 hover:text-red-400 hover:scale-110 transition-transform"
        >
          <X size={24} />
        </button>

        {success ? (
          <div className="p-10 flex flex-col items-center justify-center text-center h-[400px]">
            <CheckCircle className="text-tiffany w-16 h-16 mb-4 animate-bounce" />
            <h3 className="text-xl text-white font-serif mb-2">Sucesso!</h3>
            <p className="text-gray-400 text-sm">Recebemos seu contato. Retornaremos em breve.</p>
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-gray-800 text-center bg-gradient-to-b from-midnight-800 to-midnight-900">
              <h2 className="text-xl font-serif text-tiffany mb-1">Seja um Franqueado</h2>
              <p className="text-gray-400 text-[10px] font-light uppercase tracking-wider">
                Invista no segmento de beleza com a JLR Beauty House.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <Input 
                label="Nome Completo" 
                placeholder="Seu nome"
                value={formData.nome}
                onChange={e => setFormData({...formData, nome: e.target.value})}
                required
              />
              <Input 
                label="WhatsApp" 
                placeholder="(XX) 99999-9999"
                value={formData.telefone}
                onChange={e => setFormData({...formData, telefone: e.target.value})}
                required
              />
              <Input 
                label="E-mail" 
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                required
              />

              <Button type="submit" className="w-full mt-4" disabled={loading}>
                {loading ? 'Enviando...' : 'Enviar Solicitação'}
              </Button>
            </form>

            <div className="p-3 border-t border-gray-800 bg-midnight-800 flex justify-center items-center">
               <a href="https://wa.me/5511978935812" target="_blank" rel="noreferrer" className="text-xs text-green-500 hover:text-green-400 flex items-center gap-2">
                 <span className="uppercase tracking-wider">Dúvidas? Chamar no Whats</span>
               </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};