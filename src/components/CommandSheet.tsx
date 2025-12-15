import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, Users, CheckCircle2, CreditCard, DollarSign, Smartphone, Landmark } from 'lucide-react';
import type { Location } from '../data/menuData';

/**
 * COMPONENTE: Sheet da Comanda (Carrinho de Pedidos)
 * 
 * LAYOUT:
 * - Sheet que desliza de baixo para cima (mobile) ou lateral (desktop)
 * - Lista de itens com controles de quantidade
 * - Formas de pagamento disponíveis
 * - Total acumulado destacado
 * - Botão de finalizar pedido
 * 
 * UX:
 * - Backdrop com blur
 * - Animação suave de entrada/saída
 * - Botões de + / - para ajustar quantidade
 * - Botão de lixeira para remover item
 * - Bloqueia scroll do body quando aberto
 * - Salva pedido no backend quando garçom é chamado
 */

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  categoryName: string;
}

interface CommandSheetProps {
  cart: CartItem[];
  location: Location;
  onClose: () => void;
  onAddItem: (productId: number) => void;
  onRemoveItem: (productId: number) => void;
}

const paymentMethods = [
  {
    id: 1,
    name: 'Cartões',
    icon: CreditCard,
    color: 'text-[#3B82F6]',
    bgColor: 'bg-[#EFF6FF]'
  },
  {
    id: 2,
    name: 'Dinheiro',
    icon: DollarSign,
    color: 'text-[#10B981]',
    bgColor: 'bg-[#ECFDF5]'
  },
  {
    id: 3,
    name: 'PIX',
    icon: Smartphone,
    color: 'text-[#6366F1]',
    bgColor: 'bg-[#EEF2FF]'
  },
  {
    id: 4,
    name: 'Vale',
    icon: Landmark,
    color: 'text-[#8B5CF6]',
    bgColor: 'bg-[#F5F3FF]'
  }
];

export function CommandSheet({
  cart,
  location,
  onClose,
  onAddItem,
  onRemoveItem
}: CommandSheetProps) {
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [showTableSelector, setShowTableSelector] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Bloqueia scroll do body quando aberto
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Fecha com tecla ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCallWaiter = async () => {
    if (!selectedTable) {
      setShowTableSelector(true);
      return;
    }

    setIsSaving(true);

    try {
      // Importa credenciais do Supabase
      const { projectId, publicAnonKey } = await import('../utils/supabase/info');

      // Prepara dados do pedido
      const orderData = {
        location,
        tableNumber: selectedTable,
        items: cart,
        total,
      };

      // Envia pedido para o backend
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-51e07a6a/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (data.success) {
        setShowSuccess(true);
        // Fecha o modal após 2 segundos
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        console.error('Error saving order:', data.error);
        alert('Erro ao enviar pedido. Tente novamente.');
      }
    } catch (error) {
      console.error('Error calling waiter:', error);
      alert('Erro ao chamar garçom. Verifique sua conexão.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Sheet Content */}
      <div
        className="bg-white w-full sm:max-w-md sm:rounded-t-2xl rounded-t-2xl max-h-[85vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-[#111827]">Sua Comanda</h2>
            <p className="text-sm text-[#6B7280]">
              {totalItems} {totalItems === 1 ? 'item' : 'itens'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors"
            aria-label="Fechar comanda"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Seletor de Mesa - NOVO */}
        {showTableSelector ? (
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="text-center mb-4">
              <div className="w-14 h-14 mx-auto mb-3 bg-[#FEE2E2] rounded-full flex items-center justify-center">
                <Users className="w-7 h-7 text-[#D32F2F]" />
              </div>
              <h3 className="text-[#111827] mb-1">Selecione sua Mesa</h3>
              <p className="text-sm text-[#6B7280]">
                Para que o garçom saiba onde você está
              </p>
            </div>

            {/* Grid de Mesas */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((tableNumber) => (
                <button
                  key={tableNumber}
                  onClick={() => {
                    setSelectedTable(tableNumber);
                    setShowTableSelector(false);
                  }}
                  className="table-selector-button"
                >
                  {tableNumber}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowTableSelector(false)}
              className="w-full py-2.5 text-[#6B7280] hover:text-[#111827] transition-colors"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <>
            {/* Lista de Itens */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[#6B7280]">Sua comanda está vazia</p>
                  <p className="text-sm text-[#9CA3AF] mt-1">
                    Adicione itens do cardápio para começar
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-3 p-3 bg-[#F9FAFB] rounded-lg"
                    >
                      {/* Info do item */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[#111827] text-sm mb-0.5">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#6B7280] mb-2">
                          {item.categoryName}
                        </p>
                        <p className="text-[#D32F2F]">
                          R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                        </p>
                      </div>

                      {/* Controles de quantidade */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                          aria-label="Diminuir quantidade"
                        >
                          {item.quantity === 1 ? (
                            <Trash2 className="w-3.5 h-3.5 text-[#DC2626]" />
                          ) : (
                            <Minus className="w-3.5 h-3.5 text-[#6B7280]" />
                          )}
                        </button>

                        <span className="w-6 text-center text-[#111827]">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => onAddItem(item.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-md bg-white border border-gray-300 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="w-3.5 h-3.5 text-[#6B7280]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer com Total e Mesa Selecionada */}
            {cart.length > 0 && (
              <div className="px-4 py-4 border-t border-gray-200 space-y-3">
                {/* Mesa Selecionada - Badge clicável */}
                {selectedTable && (
                  <button
                    onClick={() => setShowTableSelector(true)}
                    className="w-full flex items-center justify-between px-3 py-2.5 bg-[#FEE2E2] rounded-lg hover:bg-[#FECACA] transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#D32F2F]" />
                      <span className="text-sm text-[#111827]">Mesa {selectedTable}</span>
                    </div>
                    <span className="text-xs text-[#6B7280]">Alterar</span>
                  </button>
                )}

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="text-[#6B7280]">Total</span>
                  <span className="text-[#111827] text-xl">
                    R$ {total.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {/* Formas de Pagamento */}
                <div className="grid grid-cols-2 gap-2">
                  {paymentMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`flex items-center gap-2 px-3 py-2 ${method.bgColor} rounded-lg`}
                    >
                      <method.icon className={`w-4 h-4 ${method.color}`} />
                      <span className="text-sm text-[#111827]">{method.name}</span>
                    </div>
                  ))}
                </div>

                {/* Botão Chamar Garçom */}
                <button
                  onClick={handleCallWaiter}
                  disabled={isSaving}
                  className="w-full py-3 bg-[#D32F2F] text-white rounded-lg hover:bg-[#B71C1C] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSaving ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    selectedTable ? 'Chamar Garçom' : 'Selecionar Mesa e Chamar'
                  )}
                </button>

                <p className="text-xs text-center text-[#9CA3AF]">
                  {selectedTable 
                    ? 'O garçom virá até sua mesa para finalizar o pedido'
                    : 'Primeiro, selecione sua mesa'}
                </p>

                {/* Mensagem de Sucesso */}
                {showSuccess && (
                  <div className="flex items-center justify-center mt-3">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
                    <span className="text-sm text-[#16A34A] ml-2">Pedido enviado!</span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}