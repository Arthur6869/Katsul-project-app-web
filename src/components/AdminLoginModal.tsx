import React, { useState, useEffect } from 'react';
import { X, Lock, Building2, AlertCircle } from 'lucide-react';

/**
 * COMPONENTE: Modal de Login Administrativo
 * 
 * FUNCIONALIDADE:
 * - Seleção de unidade (Sudoeste, Asa Norte, Asa Sul, Asa Sul 402)
 * - Campo de senha
 * - Autenticação via API
 * - Feedback visual de erro
 */

interface AdminLoginModalProps {
  onClose: () => void;
  onLoginSuccess: (location: string) => void;
}

const LOCATIONS = [
  { id: 'aguas-claras', name: 'Águas Claras' },
  { id: 'sudoeste', name: 'Sudoeste' },
  { id: 'asa-norte', name: 'Asa Norte' },
  { id: 'asa-sul', name: 'Asa Sul' },
  { id: 'asa-sul-402', name: 'Asa Sul 402' },
];

export function AdminLoginModal({ onClose, onLoginSuccess }: AdminLoginModalProps) {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Bloqueia scroll do body
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Fecha com ESC
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedLocation) {
      setError('Selecione uma unidade');
      return;
    }

    if (!password) {
      setError('Digite a senha');
      return;
    }

    setIsLoading(true);

    try {
      // Importa credenciais do Supabase
      const { projectId, publicAnonKey } = await import('../utils/supabase/info');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-51e07a6a/admin/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            location: selectedLocation,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || 'Credenciais inválidas');
        setIsLoading(false);
        return;
      }

      // Login bem-sucedido
      onLoginSuccess(selectedLocation);
    } catch (err) {
      console.error('Login error:', err);
      setError('Erro ao conectar com o servidor');
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FEE2E2] rounded-full flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#D32F2F]" />
            </div>
            <div>
              <h2 className="text-[#111827]">Acesso Administrativo</h2>
              <p className="text-xs text-[#6B7280]">Login por unidade</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-lg hover:bg-gray-50 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {/* Seleção de Unidade */}
          <div>
            <label className="block text-sm text-[#374151] mb-2">
              <Building2 className="w-4 h-4 inline mr-1" />
              Unidade
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => {
                setSelectedLocation(e.target.value);
                setError('');
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D32F2F] focus:border-transparent transition-all"
              disabled={isLoading}
            >
              <option value="">Selecione a unidade...</option>
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {loc.name}
                </option>
              ))}
            </select>
          </div>

          {/* Campo de Senha */}
          <div>
            <label className="block text-sm text-[#374151] mb-2">
              <Lock className="w-4 h-4 inline mr-1" />
              Senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              placeholder="Digite a senha..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D32F2F] focus:border-transparent transition-all"
              disabled={isLoading}
            />
          </div>

          {/* Mensagem de Erro */}
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Informação de Senha Padrão */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-800">
              <strong>Senha padrão para todas as unidades:</strong> katsu2024
            </p>
          </div>

          {/* Botões */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-[#6B7280] rounded-lg hover:bg-gray-50 transition-colors"
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#D32F2F] text-white rounded-lg hover:bg-[#B71C1C] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}