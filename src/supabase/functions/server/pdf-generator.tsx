/**
 * MÓDULO: Gerador de Relatórios em PDF
 * 
 * FUNCIONALIDADE:
 * - Gera relatórios de vendas em PDF usando jsPDF
 * - Inclui estatísticas detalhadas do dia
 * - Gráficos e tabelas formatadas
 * - Branding do Katsu Lamen
 */

import { jsPDF } from 'npm:jspdf@2.5.2';

interface ReportData {
  locationName: string;
  stats: {
    totalOrders: number;
    totalItems: number;
    totalRevenue: number;
    uniqueTables: number;
    topDishes: Array<{ name: string; count: number; category: string }>;
    ordersByHour: Record<number, number>;
    recentOrders: Array<any>;
  };
}

/**
 * Gera um PDF com o relatório de vendas
 */
export async function generateSalesReport(data: ReportData): Promise<Uint8Array> {
  const { locationName, stats } = data;
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR', { 
    day: '2-digit', 
    month: 'long', 
    year: 'numeric' 
  });
  const timeStr = now.toLocaleTimeString('pt-BR', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  // Cria documento PDF
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  let yPos = 20;
  let currentPage = 1;

  // Cores
  const redColor = '#D32F2F';
  const darkColor = '#111827';
  const grayColor = '#6B7280';
  const lightGrayColor = '#9CA3AF';

  // Função helper para adicionar nova página
  const addNewPage = () => {
    addFooter();
    doc.addPage();
    currentPage++;
    yPos = 20;
  };

  // Função helper para adicionar rodapé
  const addFooter = () => {
    doc.setFontSize(8);
    doc.setTextColor(lightGrayColor);
    doc.text(
      `Katsu Lamen - ${locationName} | Gerado em ${dateStr} as ${timeStr} | Pagina ${currentPage}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
  };

  // Função helper para verificar espaço
  const checkSpace = (needed: number) => {
    if (yPos + needed > pageHeight - 20) {
      addNewPage();
    }
  };

  // ========================================
  // CABEÇALHO
  // ========================================
  doc.setFontSize(24);
  doc.setTextColor(redColor);
  doc.text('KATSU LAMEN', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 10;
  doc.setFontSize(18);
  doc.setTextColor(darkColor);
  doc.text('Relatorio de Vendas', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 8;
  doc.setFontSize(12);
  doc.setTextColor(grayColor);
  doc.text(`Unidade: ${locationName}`, pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 6;
  doc.text(`Data: ${dateStr} as ${timeStr}`, pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 8;
  // Linha divisória
  doc.setDrawColor(229, 231, 235);
  doc.line(margin, yPos, pageWidth - margin, yPos);
  
  yPos += 10;

  // ========================================
  // RESUMO EXECUTIVO
  // ========================================
  doc.setFontSize(14);
  doc.setTextColor(redColor);
  doc.text('Resumo Executivo', margin, yPos);
  
  yPos += 10;

  // Cards de métricas
  const metrics = [
    { label: 'Pedidos Hoje', value: stats.totalOrders.toString() },
    { label: 'Itens Vendidos', value: stats.totalItems.toString() },
    { label: 'Receita Total', value: `R$ ${stats.totalRevenue.toFixed(2).replace('.', ',')}` },
    { label: 'Mesas Ativas', value: stats.uniqueTables.toString() },
  ];

  const cardWidth = 40;
  const cardHeight = 25;
  const spacing = 5;
  const startX = (pageWidth - (4 * cardWidth + 3 * spacing)) / 2;

  metrics.forEach((metric, index) => {
    const xPos = startX + (index * (cardWidth + spacing));
    
    // Card background
    doc.setFillColor(249, 250, 251);
    doc.setDrawColor(229, 231, 235);
    doc.rect(xPos, yPos, cardWidth, cardHeight, 'FD');

    // Label
    doc.setFontSize(8);
    doc.setTextColor(grayColor);
    doc.text(metric.label, xPos + cardWidth / 2, yPos + 6, { align: 'center' });

    // Value
    doc.setFontSize(16);
    doc.setTextColor(darkColor);
    doc.text(metric.value, xPos + cardWidth / 2, yPos + 16, { align: 'center' });
  });

  yPos += cardHeight + 10;

  // Ticket médio
  const avgTicket = stats.totalRevenue / (stats.totalOrders || 1);
  doc.setFontSize(10);
  doc.setTextColor(grayColor);
  doc.text(`Ticket Medio: R$ ${avgTicket.toFixed(2).replace('.', ',')}`, margin, yPos);

  yPos += 12;

  // ========================================
  // VENDAS POR HORA
  // ========================================
  checkSpace(50);
  
  doc.setFontSize(14);
  doc.setTextColor(redColor);
  doc.text('Vendas por Hora', margin, yPos);
  
  yPos += 8;

  const ordersByHour = stats.ordersByHour || {};
  const hours = Object.keys(ordersByHour).sort((a, b) => parseInt(a) - parseInt(b));
  
  if (hours.length > 0) {
    const maxOrders = Math.max(...Object.values(ordersByHour));
    const barMaxWidth = 120;

    hours.forEach((hour) => {
      checkSpace(8);
      
      const count = ordersByHour[parseInt(hour)];
      const barWidth = (count / maxOrders) * barMaxWidth;

      // Hora
      doc.setFontSize(9);
      doc.setTextColor(darkColor);
      doc.text(`${hour}h`, margin, yPos);

      // Barra
      doc.setFillColor(211, 47, 47);
      doc.rect(margin + 15, yPos - 3, barWidth, 4, 'F');

      // Número de pedidos
      doc.setFontSize(9);
      doc.setTextColor(grayColor);
      doc.text(`${count} pedido${count !== 1 ? 's' : ''}`, margin + 140, yPos);

      yPos += 6;
    });
  } else {
    doc.setFontSize(9);
    doc.setTextColor(grayColor);
    doc.text('Nenhum pedido registrado hoje.', margin, yPos);
    yPos += 6;
  }

  yPos += 8;

  // ========================================
  // PRATOS MAIS PEDIDOS
  // ========================================
  checkSpace(50);

  doc.setFontSize(14);
  doc.setTextColor(redColor);
  doc.text('Top 10 Pratos Mais Pedidos', margin, yPos);
  
  yPos += 8;

  if (stats.topDishes && stats.topDishes.length > 0) {
    stats.topDishes.slice(0, 10).forEach((dish, index) => {
      checkSpace(10);
      
      // Posição (círculo vermelho com número)
      doc.setFillColor(211, 47, 47);
      doc.circle(margin + 3, yPos - 2, 3, 'F');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(`${index + 1}`, margin + 3, yPos, { align: 'center' });

      // Nome do prato
      doc.setFontSize(9);
      doc.setTextColor(darkColor);
      const dishName = dish.name.length > 40 ? dish.name.substring(0, 37) + '...' : dish.name;
      doc.text(dishName, margin + 10, yPos);

      // Categoria
      doc.setFontSize(7);
      doc.setTextColor(grayColor);
      doc.text(dish.category, margin + 120, yPos);

      // Quantidade
      doc.setFontSize(9);
      doc.setTextColor(redColor);
      doc.text(`${dish.count}x`, pageWidth - margin - 10, yPos, { align: 'right' });

      yPos += 7;
    });
  } else {
    doc.setFontSize(9);
    doc.setTextColor(grayColor);
    doc.text('Nenhum prato pedido hoje.', margin, yPos);
    yPos += 6;
  }

  yPos += 8;

  // ========================================
  // PEDIDOS RECENTES
  // ========================================
  checkSpace(50);

  doc.setFontSize(14);
  doc.setTextColor(redColor);
  doc.text('Ultimos 5 Pedidos', margin, yPos);
  
  yPos += 8;

  if (stats.recentOrders && stats.recentOrders.length > 0) {
    stats.recentOrders.slice(0, 5).forEach((order: any) => {
      checkSpace(25);
      
      // Background do pedido
      doc.setFillColor(249, 250, 251);
      doc.setDrawColor(229, 231, 235);
      doc.rect(margin, yPos, pageWidth - 2 * margin, 22, 'FD');

      // Mesa e horário
      const orderTime = new Date(order.timestamp).toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      doc.setFontSize(10);
      doc.setTextColor(darkColor);
      doc.text(`Mesa ${order.tableNumber}`, margin + 3, yPos + 5);

      doc.setFontSize(8);
      doc.setTextColor(grayColor);
      doc.text(orderTime, margin + 3, yPos + 10);

      // Itens
      let itemsText = '';
      order.items.forEach((item: any) => {
        itemsText += `${item.quantity}x ${item.name}, `;
      });
      itemsText = itemsText.slice(0, -2); // Remove última vírgula
      
      // Trunca se muito longo
      if (itemsText.length > 80) {
        itemsText = itemsText.substring(0, 77) + '...';
      }

      doc.setFontSize(8);
      doc.setTextColor(grayColor);
      doc.text(itemsText, margin + 35, yPos + 5, { maxWidth: 100 });

      // Total
      doc.setFontSize(11);
      doc.setTextColor(redColor);
      doc.text(`R$ ${order.total.toFixed(2).replace('.', ',')}`, pageWidth - margin - 3, yPos + 8, { align: 'right' });

      yPos += 25;
    });
  } else {
    doc.setFontSize(9);
    doc.setTextColor(grayColor);
    doc.text('Nenhum pedido registrado hoje.', margin, yPos);
    yPos += 6;
  }

  // Adiciona rodapé na última página
  addFooter();

  // Converte para Uint8Array
  const pdfOutput = doc.output('arraybuffer');
  return new Uint8Array(pdfOutput);
}
