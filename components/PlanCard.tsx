import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Plan } from '../types';
import { Button } from './ui/Button';

interface PlanCardProps {
  plan: Plan;
  onSelect: (plan: Plan) => void;
}

export const PlanCard: React.FC<PlanCardProps> = ({ plan, onSelect }) => {
  const isRecommended = plan.recommended;

  return (
    <div 
      className={`relative p-8 rounded-xl transition-all duration-300 flex flex-col h-full border ${
        isRecommended 
          ? 'bg-midnight-800 border-tiffany shadow-[0_0_30px_rgba(10,186,181,0.1)] transform md:-translate-y-4' 
          : 'bg-midnight-card border-white/5 hover:border-white/10'
      }`}
    >
      {isRecommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-tiffany text-midnight-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
          <Sparkles size={12} /> Mais Popular
        </div>
      )}

      <div className="mb-6 text-center">
        <h3 className={`font-serif text-2xl mb-2 ${isRecommended ? 'text-white' : 'text-gray-200'}`}>
          {plan.name}
        </h3>
        <div className="flex justify-center items-baseline gap-1 text-tiffany">
          <span className="text-sm">R$</span>
          <span className="text-4xl font-bold">{plan.price.toFixed(2).replace('.', ',')}</span>
          <span className="text-sm text-gray-500">/{plan.period}</span>
        </div>
      </div>

      <ul className="flex-1 space-y-4 mb-8">
        {plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
            <div className={`mt-0.5 rounded-full p-0.5 ${isRecommended ? 'bg-tiffany/20 text-tiffany' : 'bg-gray-800 text-gray-400'}`}>
              <Check size={12} />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      <Button 
        variant={isRecommended ? 'primary' : 'outline'} 
        className="w-full"
        onClick={() => onSelect(plan)}
      >
        Assinar {plan.name}
      </Button>
    </div>
  );
};