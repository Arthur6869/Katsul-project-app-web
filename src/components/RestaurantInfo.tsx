import React from 'react';
import katsuLogo from 'figma:asset/d5656d2ffc265c0c8c9c319e0394e3e65cdcb149.png';

/**
 * COMPONENTE: Informações do Restaurante
 * 
 * LAYOUT (Baseado na Referência):
 * - Logo circular sobreposto ao banner (position: relative, transform: translateY)
 * - Nome do restaurante em bold
 * - Agora exibe o nome da localização selecionada
 * 
 * DESIGN DECISIONS:
 * - Logo oficial do Katsu Lamen com mascote e elementos japoneses
 * - Logo com borda branca para destacar do banner
 */

interface RestaurantInfoProps {
  locationName: string;
}

export function RestaurantInfo({ locationName }: RestaurantInfoProps) {
  return (
    <div className="relative bg-white">
      {/* Logo Circular Sobreposto (overlap com banner) */}
      <div className="flex justify-center">
        <div className="relative -mt-12 w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
          <img 
            src={katsuLogo} 
            alt="Katsu Lamen Logo" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Informações Textuais */}
      <div className="px-4 pt-4 pb-4 max-w-4xl mx-auto">
        {/* Nome (sem badge de mesa) */}
        <div className="flex items-center justify-center gap-2 mb-2 flex-wrap">
          <h1 className="text-[#111827] text-center">
            Katsu Lamen - {locationName}
          </h1>
        </div>
      </div>
    </div>
  );
}