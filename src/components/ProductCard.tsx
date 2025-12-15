import React from 'react';
import { Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Product } from '../data/menuData';

/**
 * COMPONENTE: Card de Produto (Layout Horizontal)
 * 
 * LAYOUT (Baseado na Referência):
 * - Layout horizontal: Informações à esquerda, Foto à direita
 * - Nome do produto em destaque (bold)
 * - Descrição em texto menor (cinza)
 * - Preço em vermelho (#D32F2F) abaixo da descrição
 * - Thumbnail quadrada (80x80px) à direita
 * - Botão "+" flutuante no canto da foto (adicionar à comanda)
 * 
 * DESIGN DECISIONS:
 * - Card com fundo branco e borda sutil
 * - Hover state suave para feedback tátil
 * - Botão de adicionar sempre visível (não apenas no hover - mobile-first)
 * - Foto com aspect-ratio 1:1 e object-cover
 * 
 * ACESSIBILIDADE:
 * - Estrutura semântica (article)
 * - Alt text descritivo nas imagens
 * - Botão com aria-label claro
 */

interface ProductCardProps {
  product: Product;
  onAddToCart: () => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <article className="group relative flex gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-[#FFCDD2] hover:shadow-lg transition-all duration-300 ease-out hover:-translate-y-0.5">
      {/* Informações do Produto (Esquerda) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Nome */}
        <h3 className="mb-1.5 text-[#111827] truncate group-hover:text-[#D32F2F] transition-colors duration-200">
          {product.name}
        </h3>

        {/* Descrição */}
        <p className="text-[#6B7280] text-sm mb-3 line-clamp-3 flex-1 leading-relaxed">
          {product.description}
        </p>

        {/* Preço */}
        <div className="flex items-center justify-between">
          <span className="text-[#D32F2F] relative">
            <span className="relative z-10">R$ {product.price.toFixed(2).replace('.', ',')}</span>
            {/* Underline decorativo no hover */}
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#D32F2F] to-[#E53935] group-hover:w-full transition-all duration-300" />
          </span>

          {/* Badge de disponibilidade (opcional) */}
          {!product.available && (
            <span className="text-xs text-[#9CA3AF] bg-[#F3F4F6] px-2.5 py-1 rounded-full">
              Indisponível
            </span>
          )}
        </div>
      </div>

      {/* Thumbnail + Botão Adicionar (Direita) */}
      <div className="relative flex-shrink-0">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 ring-1 ring-gray-200 group-hover:ring-[#FFCDD2] transition-all duration-300">
          <ImageWithFallback
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Botão "+" flutuante com animações aprimoradas */}
        {product.available && (
          <button
            onClick={onAddToCart}
            className="
              absolute -bottom-2 -right-2 w-9 h-9 flex items-center justify-center 
              bg-gradient-to-br from-[#D32F2F] to-[#B71C1C] 
              text-white rounded-full shadow-lg 
              hover:shadow-xl hover:shadow-[#D32F2F]/40
              hover:scale-110 active:scale-95 
              transition-all duration-300 ease-out
              ring-2 ring-white
              group-hover:animate-pulse-slow
            "
            aria-label={`Adicionar ${product.name} à comanda`}
          >
            <Plus className="w-5 h-5 transition-transform group-hover:rotate-90 duration-300" />
            
            {/* Ripple effect */}
            <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 group-hover:scale-150 transition-all duration-500" />
          </button>
        )}
      </div>
      
      {/* Shine effect no hover */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 pointer-events-none" />
    </article>
  );
}