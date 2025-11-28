import React from 'react';
import { SERVICES_DATA } from '../constants';
import { ServiceFlipCard } from './ServiceFlipCard';

interface ServicesSectionProps {
  onServiceSelect: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onServiceSelect }) => {
  return (
    <section id="services" className="py-24 bg-midnight-900 relative overflow-hidden">
      {/* Subtle decorative lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-tiffany/20 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-tiffany text-xs tracking-[0.3em] uppercase mb-3">Menu de Tratamentos</p>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Experiências Exclusivas</h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-tiffany to-transparent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {SERVICES_DATA.map((service) => (
            <ServiceFlipCard 
              key={service.id}
              {...service}
              onConsult={onServiceSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
};