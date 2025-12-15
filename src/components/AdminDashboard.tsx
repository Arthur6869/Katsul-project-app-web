import React, { useState, useEffect } from 'react';
import { X, TrendingUp, ShoppingBag, Users, DollarSign, Clock, RefreshCw, BarChart3, FileText, Download } from 'lucide-react';

/**
 * COMPONENTE: Dashboard Administrativo
 * 
 * FUNCIONALIDADE:
 * - Estatísticas em tempo real da unidade
 * - Total de pedidos do dia
 * - Pratos mais pedidos
 * - Receita total
 * - Mesas ativas
 * - Histórico recente de pedidos
 * - Atualização automática
 */

interface DashboardStats {
  totalOrders: number;
  totalItems: number;
  totalRevenue: number;
  uniqueTables: number;
  topDishes: Array<{ name: string; count: number; category: string }>;
  ordersByHour: Record<number, number>;
  recentOrders: Array<any>;
}

interface AdminDashboardProps {
  location: string;
  locationName: string;
  onClose: () => void;
  onLogout: () => void;
}

export function AdminDashboard({ location, locationName, onClose, onLogout }: AdminDashboardProps) {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Busca estatísticas
  const fetchStats = async () => {
    try {
      const { projectId, publicAnonKey } = await import('../utils/supabase/info');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-51e07a6a/admin/stats/${location}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setStats(data.stats);
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Gerar relatório em PDF
  const generatePDFReport = async () => {
    setIsGeneratingPDF(true);
    try {
      const { projectId, publicAnonKey } = await import('../utils/supabase/info');

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-51e07a6a/admin/generate-pdf/${location}`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        // Nome do arquivo com data e localização
        const today = new Date();
        const dateStr = today.toLocaleDateString('pt-BR').replace(/\//g, '-');
        const timeStr = today.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }).replace(/:/g, 'h');
        a.download = `Relatorio_Vendas_${locationName.replace(/\s/g, '_')}_${dateStr}_${timeStr}.pdf`;
        
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        console.error('Erro ao gerar PDF:', await response.text());
        alert('Erro ao gerar relatório. Tente novamente.');
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Erro ao gerar relatório. Tente novamente.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Carrega dados ao montar
  useEffect(() => {
    fetchStats();

    // Auto-refresh a cada 30 segundos
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [location]);

  // Bloqueia scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  // Formata moeda
  const formatCurrency = (value: number) => {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  };

  // Formata hora
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 overflow-y-auto">
      {/* Header Fixo */}
      <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-[#111827] text-xl">Dashboard - {locationName}</h1>
              <p className="text-sm text-[#6B7280]">
                Atualizado às {lastUpdate.toLocaleTimeString('pt-BR')}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={fetchStats}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                title="Atualizar dados"
              >
                <RefreshCw className="w-5 h-5 text-[#6B7280]" />
              </button>
              <button
                onClick={onLogout}
                className="px-4 py-2 text-sm text-[#6B7280] hover:text-[#D32F2F] transition-colors"
              >
                Sair
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-[#D32F2F] border-t-transparent rounded-full animate-spin" />
            <p className="text-[#6B7280] mt-4">Carregando estatísticas...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Cards de Estatísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total de Pedidos */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-sm text-[#6B7280]">Pedidos Hoje</p>
                </div>
                <p className="text-3xl text-[#111827]">{stats?.totalOrders || 0}</p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  {stats?.totalItems || 0} itens no total
                </p>
              </div>

              {/* Receita Total */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-[#6B7280]">Receita Hoje</p>
                </div>
                <p className="text-3xl text-[#111827]">
                  {formatCurrency(stats?.totalRevenue || 0)}
                </p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  Ticket médio: {formatCurrency((stats?.totalRevenue || 0) / (stats?.totalOrders || 1))}
                </p>
              </div>

              {/* Mesas Ativas */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-sm text-[#6B7280]">Mesas Ativas</p>
                </div>
                <p className="text-3xl text-[#111827]">{stats?.uniqueTables || 0}</p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  de 20 mesas disponíveis
                </p>
              </div>

              {/* Hora de Pico */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <p className="text-sm text-[#6B7280]">Hora de Pico</p>
                </div>
                <p className="text-3xl text-[#111827]">
                  {(() => {
                    const ordersByHour = stats?.ordersByHour || {};
                    const peakHour = Object.entries(ordersByHour).sort((a, b) => b[1] - a[1])[0];
                    return peakHour ? `${peakHour[0]}h` : '--';
                  })()}
                </p>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  {(() => {
                    const ordersByHour = stats?.ordersByHour || {};
                    const peakHour = Object.entries(ordersByHour).sort((a, b) => b[1] - a[1])[0];
                    return peakHour ? `${peakHour[1]} pedidos` : 'Sem dados';
                  })()}
                </p>
              </div>
            </div>

            {/* Top Pratos */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#FEE2E2] rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#D32F2F]" />
                </div>
                <h2 className="text-[#111827]">Pratos Mais Pedidos</h2>
              </div>
              {stats?.topDishes && stats.topDishes.length > 0 ? (
                <div className="space-y-3">
                  {stats.topDishes.map((dish, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 bg-[#D32F2F] text-white rounded-full flex items-center justify-center">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[#111827]">{dish.name}</p>
                        <p className="text-xs text-[#6B7280]">{dish.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#D32F2F]">{dish.count}x</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#6B7280] text-center py-8">
                  Nenhum prato pedido hoje
                </p>
              )}
            </div>

            {/* Pedidos Recentes */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                </div>
                <h2 className="text-[#111827]">Pedidos Recentes</h2>
              </div>
              {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                <div className="space-y-3">
                  {stats.recentOrders.map((order: any, index: number) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#6B7280]" />
                          <span className="text-sm text-[#111827]">Mesa {order.tableNumber}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#6B7280]" />
                          <span className="text-sm text-[#6B7280]">{formatTime(order.timestamp)}</span>
                        </div>
                      </div>
                      <div className="space-y-1 mb-2">
                        {order.items.map((item: any, itemIndex: number) => (
                          <p key={itemIndex} className="text-xs text-[#6B7280]">
                            {item.quantity}x {item.name}
                          </p>
                        ))}
                      </div>
                      <p className="text-sm text-[#D32F2F]">
                        Total: {formatCurrency(order.total)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#6B7280] text-center py-8">
                  Nenhum pedido registrado hoje
                </p>
              )}
            </div>

            {/* Botão para gerar relatório em PDF */}
            <div className="bg-gradient-to-br from-white to-[#FEE2E2]/20 rounded-xl p-6 shadow-sm border-2 border-[#FFCDD2] hover:border-[#D32F2F] transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#D32F2F] to-[#B71C1C] rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[#111827] mb-1">Relatório de Vendas em PDF</h2>
                    <p className="text-sm text-[#6B7280] leading-relaxed">
                      Gere um relatório completo com todas as vendas do dia até o momento atual.
                      <br />
                      <span className="text-xs text-[#9CA3AF]">
                        Incluindo: vendas por hora, pratos mais pedidos, receita total e análise detalhada.
                      </span>
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={generatePDFReport}
                  disabled={isGeneratingPDF}
                  className={`
                    group flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-300
                    ${isGeneratingPDF 
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-[#D32F2F] to-[#B71C1C] text-white shadow-lg hover:shadow-xl hover:shadow-[#D32F2F]/40 hover:scale-105 active:scale-95'
                    }
                  `}
                >
                  {isGeneratingPDF ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Gerando PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5 group-hover:animate-bounce" />
                      <span>Baixar Relatório</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}