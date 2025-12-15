import React, { useRef, useEffect } from 'react';
import { CategoryMenu } from './CategoryMenu';
import type { Category } from '../data/menuData';

/**
 * COMPONENTE: Navegação por Categorias (Sticky Tabs)
 * 
 * LAYOUT (Baseado na Referência - CRÍTICO):
 * - Botão hamburguer à esquerda com espaçamento
 * - Barra horizontal com scroll (overflow-x-auto)
 * - Sticky positioning abaixo das informações do restaurante
 * - Tabs com nomes das categorias
 * 
 * ESTADO ATIVO:
 * - Borda inferior grossa vermelha (border-bottom: 3px solid #D32F2F)
 * - Texto em negrito
 * - Scroll automático para manter tab ativa visível
 * 
 * RESPONSIVIDADE:
 * - Mobile: scroll horizontal nativo
 * - Desktop: centralizado com espaçamento
 * 
 * UX:
 * - Touch-friendly (padding generoso)
 * - Smooth scroll
 * - Esconde scrollbar mantendo funcionalidade
 */

interface CategoryTabsProps {
  categories: Category[];
  activeCategory: number;
  onCategoryChange: (categoryId: number) => void;
  searchActive: boolean; // Desabilita seleção quando há busca ativa
}

export function CategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
  searchActive
}: CategoryTabsProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll para a tab ativa quando muda
  useEffect(() => {
    if (activeTabRef.current && navRef.current && !searchActive) {
      const button = activeTabRef.current;
      const nav = navRef.current;
      
      const buttonLeft = button.offsetLeft;
      const buttonWidth = button.offsetWidth;
      const navWidth = nav.offsetWidth;
      const scrollPosition = buttonLeft - (navWidth / 2) + (buttonWidth / 2);
      
      nav.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
    }
  }, [activeCategory, searchActive]);

  return (
    <nav className="sticky top-[61px] z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center max-w-4xl mx-auto">
        {/* Menu Hamburguer */}
        <div className="flex-shrink-0 pl-4 pr-2">
          <CategoryMenu
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={onCategoryChange}
          />
        </div>

        {/* Separador visual */}
        <div className="w-px h-8 bg-gray-200 flex-shrink-0" />

        {/* Tabs de Categorias */}
        <div
          ref={navRef}
          className="flex-1 overflow-x-auto scrollbar-hide"
        >
          <div className="flex gap-0">
            {categories.map((category) => {
              const isActive = activeCategory === category.id && !searchActive;
              
              return (
                <button
                  key={category.id}
                  ref={isActive ? activeTabRef : null}
                  onClick={() => !searchActive && onCategoryChange(category.id)}
                  disabled={searchActive}
                  className={`
                    relative px-5 py-3.5 whitespace-nowrap transition-all duration-300 ease-out
                    ${isActive
                      ? 'text-[#D32F2F]'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-gradient-to-b hover:from-[#F9FAFB] hover:to-transparent'
                    }
                    ${searchActive ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    group
                  `}
                >
                  {/* Texto da categoria */}
                  <span className="relative z-10">{category.name}</span>
                  
                  {/* Borda inferior animada */}
                  <div 
                    className={`
                      absolute bottom-0 left-0 right-0 h-[3px] transition-all duration-300 ease-out
                      ${isActive 
                        ? 'bg-gradient-to-r from-[#D32F2F] via-[#E53935] to-[#D32F2F] shadow-[0_0_8px_rgba(211,47,47,0.4)]' 
                        : 'bg-transparent group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-[#FFCDD2] group-hover:to-transparent'
                      }
                    `}
                  />
                  
                  {/* Glow effect no hover */}
                  {!searchActive && (
                    <div className={`
                      absolute inset-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100
                      bg-gradient-to-b from-[#FEE2E2]/30 to-transparent pointer-events-none
                      ${isActive ? 'hidden' : ''}
                    `} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}