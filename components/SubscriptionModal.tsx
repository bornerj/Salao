
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Plan } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { jlrApi } from '../services/api';

interface SubscriptionModalProps {
  plan: Plan | null;
  isOpen: boolean;
  onClose: () => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ plan, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen || !plan) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Connect to Google Sheet (Packs tab)
      await jlrApi.saveSale({
        action: 'saveSale',
        nome: formData.name,
        email: formData.email,
        telefone: formData.phone,
        plano: plan.name,
        valor: plan.price
      });

      setSuccess(true);
      
      // Clear form for next time
      setTimeout(() => {
         setFormData({ name: '', email: '', phone: '' });
      }, 500);

    } catch (error) {
      alert("Houve um erro ao processar sua solicitação. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Primeiro, chama a função original para fechar o modal
    onClose();
    // Aguarda um pouco para a animação de saída e depois reseta o estado
    setTimeout(() => {
      setSuccess(false);
    }, 300); // 300ms é um bom tempo para a maioria das animações de fade-out
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose}></div>
      
      <div className="bg-midnight-card border border-gray-800 w-full max-w-md rounded-2xl p-8 relative z-10 shadow-2xl animate-fade-in">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {success ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-tiffany/20 text-tiffany rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">✓</span>
            </div>
            <h3 className="font-serif text-2xl text-white mb-2">Solicitação Enviada!</h3>
            <p className="text-gray-400 mb-6">
              Obrigado, {formData.name}. Nossa equipe entrará em contato pelo WhatsApp ({formData.phone}) para finalizar sua adesão ao plano {plan.name}.
            </p>
            <Button onClick={handleClose} className="w-full">Fechar</Button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="text-tiffany text-xs uppercase tracking-widest">Você selecionou</span>
              <h3 className="font-serif text-3xl text-white mt-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mt-2">
                Preencha seus dados para iniciarmos seu cadastro.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input 
                label="Nome Completo" 
                placeholder="Ex: Maria Silva"
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <Input 
                label="E-mail" 
                type="email" 
                placeholder="Ex: maria@email.com"
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <Input 
                label="WhatsApp" 
                placeholder="Ex: (11) 99999-9999"
                required
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
              
              <div className="pt-4">
                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-gray-400">Total Mensal</span>
                  <span className="text-xl text-white font-bold">R$ {plan.price.toFixed(2).replace('.', ',')}</span>
                </div>
                
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Processando...' : 'Confirmar Interesse'}
                </Button>
                <p className="text-center text-gray-600 text-xs mt-4">
                  *Não cobramos nada agora. O pagamento é feito presencialmente.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
