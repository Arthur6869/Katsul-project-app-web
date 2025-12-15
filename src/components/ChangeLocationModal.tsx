import React from 'react';
import { MapPin, X, AlertTriangle } from 'lucide-react';

/**
 * COMPONENTE: Modal de Confirmação para Trocar Localização
 * 
 * FUNCIONALIDADE:
 * - Avisa que trocar de local limpará o carrinho
 * - Botões de confirmar/cancelar
 * 
 * VISUAL:
 * - Overlay escuro com blur
 * - Card branco centralizado
 * - Ícone de alerta amarelo
 */

interface ChangeLocationModalProps {
  currentLocation: string;
  cartItemCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ChangeLocationModal({
  currentLocation,
  cartItemCount,
  onConfirm,
  onCancel,
}: ChangeLocationModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm mx-4 w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            </div>
            <h2 className="text-[#111827]">Trocar Local?</h2>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Fechar modal"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 text-[#D32F2F] mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#6B7280] mb-1">Você está em:</p>
              <p className="text-[#111827]">{currentLocation}</p>
            </div>
          </div>

          {cartItemCount > 0 && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Atenção:</strong> Você tem {cartItemCount} {cartItemCount === 1 ? 'item' : 'itens'} no carrinho.
                {' '}Ao trocar de local, sua comanda será esvaziada.
              </p>
            </div>
          )}

          <p className="text-sm text-[#6B7280]">
            Deseja escolher outra unidade do Katsu Lamen?
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors text-[#111827]"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 bg-[#D32F2F] hover:bg-[#B71C1C] active:bg-[#9A0007] rounded-lg transition-colors text-white"
          >
            Trocar Local
          </button>
        </div>
      </div>
    </div>
  );
}
