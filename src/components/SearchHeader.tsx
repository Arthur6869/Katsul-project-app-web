import React from 'react';
import { Search, Home, ShoppingBag, MapPin, ArrowLeft } from 'lucide-react';

/**
 * COMPONENTE: Header Global com Busca
 * 
 * LAYOUT (Baseado na Referência):
 * - Barra superior branca fixa (position: fixed)
 * - Input de busca com ícone de lupa à esquerda
 * - Ícones de ação à direita: Trocar Local, Início (Home) e Comanda (Lista)
 * 
 * ESTILIZAÇÃO:
 * - Input com fundo cinza claro (#F3F4F6) e bordas arredondadas
 * - Placeholder: "Buscar no cardápio"
 * - Badge vermelho no ícone da comanda quando há itens
 * 
 * ACESSIBILIDADE:
 * - Labels para screen readers
 * - Aria-labels descritivos
 * - Focus states visíveis
 */

interface SearchHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  cartItemCount: number;
  onCommandClick: () => void;
  onChangeLocation?: () => void;
  locationName?: string;
  onBackToWelcome?: () => void;
}

export function SearchHeader({
  searchQuery,
  onSearchChange,
  cartItemCount,
  onCommandClick,
  onChangeLocation,
  locationName,
  onBackToWelcome
}: SearchHeaderProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center gap-3 px-4 py-3 max-w-4xl mx-auto">
        {/* Input de Busca */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar no cardápio"
            className="w-full pl-10 pr-4 py-2.5 bg-[#F3F4F6] rounded-lg border-0 text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/20 transition-shadow"
            aria-label="Campo de busca do cardápio"
          />
        </div>

        {/* Botão Trocar Local */}
        {onChangeLocation && locationName && (
          <button
            onClick={onChangeLocation}
            className="p-2.5 rounded-lg hover:bg-[#F3F4F6] active:bg-[#E5E7EB] transition-colors"
            aria-label={`Trocar local para ${locationName}`}
          >
            <MapPin className="w-5 h-5 text-[#6B7280]" />
          </button>
        )}

        {/* Botão Início */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-lg hover:bg-[#F3F4F6] active:bg-[#E5E7EB] transition-colors"
          aria-label="Voltar ao início"
        >
          <Home className="w-5 h-5 text-[#6B7280]" />
        </button>

        {/* Botão Comanda (com badge de contagem) */}
        <button
          onClick={onCommandClick}
          className="relative p-2.5 rounded-lg hover:bg-[#F3F4F6] active:bg-[#E5E7EB] transition-colors"
          aria-label={`Ver comanda (${cartItemCount} ${cartItemCount === 1 ? 'item' : 'itens'})`}
        >
          <ShoppingBag className="w-5 h-5 text-[#6B7280]" />
          
          {/* Badge de contagem */}
          {cartItemCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 flex items-center justify-center bg-[#D32F2F] text-white text-xs rounded-full">
              {cartItemCount > 99 ? '99+' : cartItemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}