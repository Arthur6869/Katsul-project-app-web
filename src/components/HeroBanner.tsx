import React from 'react';
import heroBannerImage from 'figma:asset/145a62dc24cd2137b4ce14497999a7f28c9382a8.png';

/**
 * COMPONENTE: Hero Banner
 * 
 * DESIGN (Baseado na Referência):
 * - Banner largo full-width abaixo do header
 * - Ilustração oficial do Katsu Lamen com mascotes kawaii
 * - Ambiente japonês tradicional com tigela gigante de ramen
 * - Altura fixa otimizada para mobile e desktop
 * 
 * RESPONSIVIDADE:
 * - Mesma imagem panorâmica em todas as resoluções
 * - object-fit: cover para evitar distorção
 * - Posicionamento otimizado
 * 
 * PERFORMANCE:
 * - Imagem direta do Figma (sem lazy loading para hero)
 * - Dimensões fixas para evitar layout shift (CLS)
 */

export function HeroBanner() {
  return (
    <div className="relative w-full bg-gradient-to-br from-[#8B4513] to-[#D2691E] mt-[61px]">
      {/* Container com aspect-ratio responsivo */}
      <div className="relative w-full h-[180px] sm:h-[220px] md:h-[260px] overflow-hidden">
        {/* Banner único para todas as resoluções */}
        <img
          src={heroBannerImage}
          alt="Katsu Lamen - Ilustração kawaii com mascotes japoneses"
          className="w-full h-full object-cover object-center"
        />
        
        {/* Overlay sutil para melhorar contraste */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10" />
      </div>
    </div>
  );
}