import React from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { locations, type Location } from '../data/menuData';
import katsuLogo from 'figma:asset/d5656d2ffc265c0c8c9c319e0394e3e65cdcb149.png';

/**
 * COMPONENTE: Seletor de Localização/Unidade
 * 
 * DESIGN:
 * - Grid de cards com as unidades do Katsu Lamen
 * - Visual chamativo com animações CSS
 * - Cards clicáveis com hover effects
 * - Transição suave entre seleção e cardápio
 * 
 * FLUXO:
 * Welcome Page → Location Selector → Menu Page (filtrado por localização)
 */

interface LocationSelectorProps {
  onSelectLocation: (location: Location) => void;
  onBack: () => void;
}

export function LocationSelector({ onSelectLocation, onBack }: LocationSelectorProps) {
  return (
    <div className="location-selector-container">
      {/* Background com gradiente */}
      <div className="location-gradient" />

      {/* Pattern decorativo */}
      <div className="location-pattern" />

      {/* Conteúdo principal */}
      <div className="location-content">
        {/* Header */}
        <div className="location-header fade-in-location-1">
          <button
            onClick={onBack}
            className="location-back-button"
          >
            ← Voltar
          </button>
          
          <div className="location-logo">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full shadow-xl ring-4 ring-white/30 overflow-hidden">
              <img src={katsuLogo} alt="Katsu Lamen Logo" className="w-full h-full object-cover" />
            </div>
          </div>

          <h1 className="location-title">
            Escolha sua Unidade
          </h1>
          
          <p className="location-subtitle">
            Selecione o restaurante mais próximo de você
          </p>
        </div>

        {/* Grid de Unidades */}
        <div className="location-grid">
          {locations.map((location, index) => (
            <button
              key={location.id}
              onClick={() => onSelectLocation(location.id)}
              className="location-card"
              style={{
                animationDelay: `${0.1 * (index + 1)}s`
              }}
            >
              <div className="location-card-icon">
                <MapPin className="w-6 h-6 text-[#D32F2F]" />
              </div>

              <div className="location-card-content">
                <h3 className="location-card-name">
                  {location.name}
                </h3>
                <p className="location-card-address">
                  {location.address}
                </p>
              </div>

              <div className="location-card-arrow">
                <ChevronRight className="w-5 h-5 text-[#9CA3AF] group-hover:text-[#D32F2F] transition-colors" />
              </div>

              {/* Efeito shimmer no hover */}
              <div className="location-card-shimmer" />
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="location-footer fade-in-location-7">
          Cada unidade possui pratos exclusivos
        </p>
      </div>

      {/* Decoração de ondas */}
      <div className="location-waves">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="wave-svg"
        >
          <path
            d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
            className="wave-path wave-1"
          />
        </svg>
      </div>
    </div>
  );
}