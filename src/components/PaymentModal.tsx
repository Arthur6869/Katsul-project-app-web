import React, { useEffect } from 'react';
import { X, CreditCard, DollarSign, Smartphone, Landmark } from 'lucide-react';

/**
 * COMPONENTE: Modal de Formas de Pagamento
 * 
 * LAYOUT:
 * - Modal centralizado com backdrop
 * - Lista de métodos de pagamento aceitos
 * - Ícones ilustrativos para cada método
 * 
 * INFORMAÇÕES:
 * - Cartões (Débito/Crédito)
 * - Dinheiro
 * - PIX
 * - Outros métodos populares
 */

interface PaymentModalProps {
  onClose: () => void;
}

const paymentMethods = [
  {
    id: 1,
    name: 'Cartões de Débito e Crédito',
    description: 'Visa, Mastercard, Elo, American Express',
    icon: CreditCard,
    color: 'text-[#3B82F6]'
  },
  {
    id: 2,
    name: 'Dinheiro',
    description: 'Pagamento em espécie diretamente no caixa',
    icon: DollarSign,
    color: 'text-[#10B981]'
  },
  {
    id: 3,
    name: 'PIX',
    description: 'Transferência instantânea via QR Code',
    icon: Smartphone,
    color: 'text-[#6366F1]'
  },
  {
    id: 4,
    name: 'Vale Refeição',
    description: 'Alelo, Sodexo, Ticket (consulte disponibilidade)',
    icon: Landmark,
    color: 'text-[#8B5CF6]'
  }
];

export function PaymentModal({ onClose }: PaymentModalProps) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      {/* Modal Content */}
      <div
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-[#111827]">Formas de Pagamento</h2>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Lista de Métodos */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            
            return (
              <div
                key={method.id}
                className="flex gap-4 p-4 bg-[#F9FAFB] rounded-lg"
              >
                <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white ${method.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#111827] mb-1">
                    {method.name}
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    {method.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-[#F9FAFB] rounded-b-2xl">
          <p className="text-sm text-center text-[#6B7280]">
            O pagamento é realizado diretamente no restaurante após a refeição
          </p>
        </div>
      </div>
    </div>
  );
}
