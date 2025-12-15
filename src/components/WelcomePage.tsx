import React from 'react';
import { ChevronRight, UtensilsCrossed, Sparkles, Coffee } from 'lucide-react';
import katsuLogo from 'figma:asset/d5656d2ffc265c0c8c9c319e0394e3e65cdcb149.png';

/**
 * COMPONENTE: Página de Boas-Vindas
 * 
 * DESIGN:
 * - Layout full-screen com gradiente animado
 * - Logo oficial do Katsu Lamen
 * - Elementos flutuantes com animações CSS
 * - Tipografia grande e impactante
 * - Botão de call-to-action proeminente
 * 
 * ANIMAÇÕES:
 * - Gradiente de fundo animado (gradient-shift)
 * - Elementos flutuantes (float)
 * - Fade-in sequencial dos elementos
 * - Pulse no logo para chamar atenção
 * - Shimmer removido do título "Katsu Lamen"
 * 
 * UX:
 * - Mobile-first com adaptação para desktop
 * - Transição suave para o cardápio
 */

interface WelcomePageProps {
  onEnter: () => void;
}

export function WelcomePage({ onEnter }: WelcomePageProps) {
  return (
    <div className="welcome-container">
      {/* Background com gradiente animado */}
      <div className="welcome-gradient" />

      {/* Elementos decorativos flutuantes */}
      <div className="floating-elements">
        <div className="floating-icon floating-1">
          <UtensilsCrossed className="w-8 h-8 text-white/20" />
        </div>
        <div className="floating-icon floating-2">
          <Sparkles className="w-6 h-6 text-white/15" />
        </div>
        <div className="floating-icon floating-3">
          <Coffee className="w-7 h-7 text-white/20" />
        </div>
        <div className="floating-icon floating-4">
          <Sparkles className="w-5 h-5 text-white/15" />
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="welcome-content">
        {/* Logo/Badge */}
        <div className="welcome-badge fade-in-1">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center shadow-2xl ring-4 ring-white/30 animate-pulse-slow overflow-hidden">
            <img src={katsuLogo} alt="Katsu Lamen Logo" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Título Principal */}
        <h1 className="welcome-title fade-in-2">
          Bem-vindo ao
          <span className="welcome-title-highlight"> Katsu Lamen</span>
        </h1>

        {/* Subtítulo */}
        <p className="welcome-subtitle fade-in-3">
          Brasília
        </p>

        {/* Descrição */}
        <p className="welcome-description fade-in-4">
          Descubra o autêntico sabor japonês<br />
          Ramens artesanais • Entradas tradicionais • Drinks especiais
        </p>

        {/* Badge Mesa */}
        <div className="welcome-table-badge fade-in-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
            <span className="text-white">Mesa 1</span>
          </div>
        </div>

        {/* Botão de Entrada */}
        <button
          onClick={onEnter}
          className="welcome-button fade-in-6"
        >
          <span className="welcome-button-text">
            Ver Cardápio
          </span>
          <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
        </button>

        {/* Texto auxiliar */}
        <p className="welcome-footer fade-in-7">
          Toque para começar sua experiência gastronômica
        </p>
      </div>

      {/* Ondas decorativas no rodapé */}
      <div className="welcome-waves">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="wave-svg"
        >
          <path
            d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
            className="wave-path wave-1"
          />
          <path
            d="M0,20 C200,80 400,20 600,60 C800,100 1000,40 1200,80 L1200,120 L0,120 Z"
            className="wave-path wave-2"
          />
        </svg>
      </div>
    </div>
  );
}