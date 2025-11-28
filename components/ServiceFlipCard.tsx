import React from 'react';
import { Button } from './ui/Button';

interface ServiceFlipCardProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  onConsult: (serviceName: string) => void;
}

export const ServiceFlipCard: React.FC<ServiceFlipCardProps> = ({
  id,
  title,
  subtitle,
  description,
  image,
  onConsult
}) => {
  return (
    <div className="group relative w-full h-[400px] perspective-1000 cursor-pointer">
      {/* Inner Container: This rotates */}
      <div className="relative w-full h-full transition-transform duration-700 transform-style-3d group-hover:rotate-y-180">
        
        {/* FRONT FACE */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-midnight-900 border border-gray-800 rounded-lg overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition duration-900" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-transparent to-transparent opacity-90"></div>
          <div className="absolute bottom-8 left-0 w-full text-center px-4">
            <h3 className="text-2xl font-serif text-tiffany italic mb-2">{title}</h3>
            <p className="text-gray-300 text-xs tracking-widest uppercase">{subtitle}</p>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-midnight-800 border border-tiffany rounded-lg p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-xl font-serif text-tiffany mb-4">{title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
            {description}
          </p>
          <Button 
            variant="outline" 
            size="sm"
            className="bg-black hover:bg-tiffany hover:text-midnight-900 hover:scale-105 active:scale-95 transition-all duration-300 font-bold tracking-wider"
            onClick={(e) => {
              e.stopPropagation();
              onConsult(id);
            }}
          >
            Agendar Agora
          </Button>
        </div>

      </div>
    </div>
  );
};