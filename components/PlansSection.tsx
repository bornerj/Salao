import React from 'react';
import { PLANS } from '../constants';
import { PlanCard } from './PlanCard';
import { Plan } from '../types';

interface PlansSectionProps {
  onSelectPlan: (plan: Plan) => void;
}

export const PlansSection: React.FC<PlansSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="plans" className="py-24 bg-midnight-900 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tiffany/30 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-tiffany text-sm uppercase tracking-widest font-semibold">Assinaturas Exclusivas</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white mt-4 mb-6">Escolha o Seu Estilo de Cuidado</h2>
          <p className="text-gray-400 font-light">
            Torne-se um membro VIP e desfrute de cuidados contínuos com benefícios exclusivos e prioridade de agendamento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onSelect={onSelectPlan} />
          ))}
        </div>
      </div>
    </section>
  );
};