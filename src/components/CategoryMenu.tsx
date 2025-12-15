import React, { useState, useEffect } from 'react';

/**
 * COMPONENTE: Menu Hamburguer de Categorias
 * 
 * DESIGN:
 * - Botão hamburguer animado (3 linhas)
 * - Dropdown elegante com categorias
 * - Animações CSS suaves
 * - Design clean com paleta Katsu Lamen
 * 
 * UX:
 * - Animação das linhas do hamburguer ao abrir/fechar
 * - Backdrop com blur quando aberto
 * - Fecha ao clicar fora ou pressionar ESC
 * - Scroll suave ao selecionar categoria
 */

interface Category {
  id: number;
  name: string;
  subtitle?: string;
}

interface CategoryMenuProps {
  categories: Category[];
  activeCategory: number;
  onCategoryChange: (categoryId: number) => void;
}

export function CategoryMenu({ categories, activeCategory, onCategoryChange }: CategoryMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Fecha menu ao pressionar ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  // Bloqueia scroll do body quando menu está aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCategorySelect = (categoryId: number) => {
    onCategoryChange(categoryId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Botão Hamburguer */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hamburger-button"
        aria-label={isOpen ? 'Fechar menu de categorias' : 'Abrir menu de categorias'}
        aria-expanded={isOpen}
      >
        <div className={`hamburger-icon ${isOpen ? 'open' : ''}`}>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="category-menu-backdrop"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Dropdown Menu */}
      <div className={`category-menu-dropdown ${isOpen ? 'open' : ''}`}>
        <div className="category-menu-header">
          <h3 className="text-[#111827]">Categorias</h3>
          <p className="text-sm text-[#6B7280] mt-1">
            Escolha uma categoria para navegar
          </p>
        </div>

        <nav className="category-menu-list">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategorySelect(category.id)}
              className={`category-menu-item ${activeCategory === category.id ? 'active' : ''}`}
            >
              {/* Nome da categoria */}
              <span className="flex-1 text-left text-[#111827]">
                {category.name}
              </span>

              {/* Indicador visual da categoria ativa */}
              {activeCategory === category.id && (
                <div className="w-2 h-2 bg-[#D32F2F] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="category-menu-footer">
          <p className="text-xs text-center text-[#9CA3AF]">
            Deslize para ver todos os pratos
          </p>
        </div>
      </div>
    </>
  );
}