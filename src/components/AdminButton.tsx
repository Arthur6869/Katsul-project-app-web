import React from 'react';
import { Shield } from 'lucide-react';

/**
 * COMPONENTE: Botão Flutuante de Acesso Admin
 * 
 * POSICIONAMENTO:
 * - Canto inferior direito (fixed)
 * - Sobrepõe todo o conteúdo (z-index alto)
 * 
 * VISUAL:
 * - Ícone de escudo
 * - Fundo vermelho da marca
 * - Sombra suave
 * - Hover com escala
 */

interface AdminButtonProps {
  onClick: () => void;
}

export function AdminButton({ onClick }: AdminButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-[#D32F2F] hover:bg-[#B71C1C] text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-[9999]"
      aria-label="Acesso administrativo"
      title="Acesso administrativo"
      style={{
        boxShadow: '0 4px 14px 0 rgba(211, 47, 47, 0.4)',
      }}
    >
      <Shield className="w-6 h-6" />
      {/* Indicador de pulso para chamar atenção */}
      <span className="absolute inset-0 rounded-full bg-[#D32F2F] animate-ping opacity-75" style={{ zIndex: -1 }} />
    </button>
  );
}