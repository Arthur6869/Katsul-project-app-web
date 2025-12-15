/**
 * ADMIN MODULE
 * Gerencia autenticação de administradores e operações do dashboard
 */

import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Credenciais de admin por unidade (em produção, usar hash de senha)
const ADMIN_CREDENTIALS: Record<string, string> = {
  'aguas-claras': 'katsu2024',
  'sudoeste': 'katsu2024',
  'asa-norte': 'katsu2024',
  'asa-sul': 'katsu2024',
  'asa-sul-402': 'katsu2024',
};

/**
 * Autentica administrador por unidade
 */
export async function authenticateAdmin(location: string, password: string): Promise<boolean> {
  const normalizedLocation = location.toLowerCase().replace(/\s+/g, '-');
  return ADMIN_CREDENTIALS[normalizedLocation] === password;
}

/**
 * Salva um pedido no KV store
 */
export async function saveOrder(orderData: {
  location: string;
  tableNumber: number;
  items: Array<{ id: number; name: string; price: number; quantity: number; categoryName: string }>;
  total: number;
}) {
  const orderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const timestamp = new Date().toISOString();

  const order = {
    id: orderId,
    location: orderData.location,
    tableNumber: orderData.tableNumber,
    items: orderData.items,
    total: orderData.total,
    timestamp,
    status: 'pending', // pending, completed, cancelled
  };

  await kv.set(orderId, order);

  // Também salva referência por localização para facilitar queries
  const locationKey = `location_orders_${orderData.location}`;
  const locationOrders = (await kv.get(locationKey)) || [];
  locationOrders.push(orderId);
  await kv.set(locationKey, locationOrders);

  return order;
}

/**
 * Busca todos os pedidos de uma localização
 */
export async function getOrdersByLocation(location: string) {
  const locationKey = `location_orders_${location}`;
  const orderIds = (await kv.get(locationKey)) || [];

  if (orderIds.length === 0) {
    return [];
  }

  const orders = await kv.mget(orderIds);
  return orders.filter(order => order !== null);
}

/**
 * Busca estatísticas do dashboard para uma localização
 */
export async function getDashboardStats(location: string) {
  const orders = await getOrdersByLocation(location);

  // Filtrar pedidos de hoje
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayOrders = orders.filter((order: any) => {
    const orderDate = new Date(order.timestamp);
    return orderDate >= today;
  });

  // Calcular total de itens pedidos
  const totalItems = todayOrders.reduce((sum: number, order: any) => {
    return sum + order.items.reduce((itemSum: number, item: any) => itemSum + item.quantity, 0);
  }, 0);

  // Calcular receita total
  const totalRevenue = todayOrders.reduce((sum: number, order: any) => sum + order.total, 0);

  // Contar pratos mais pedidos
  const dishCounts: Record<string, { name: string; count: number; category: string }> = {};
  todayOrders.forEach((order: any) => {
    order.items.forEach((item: any) => {
      if (!dishCounts[item.id]) {
        dishCounts[item.id] = { name: item.name, count: 0, category: item.categoryName };
      }
      dishCounts[item.id].count += item.quantity;
    });
  });

  // Top 5 pratos
  const topDishes = Object.values(dishCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // Contar mesas únicas que fizeram pedidos
  const uniqueTables = new Set(todayOrders.map((order: any) => order.tableNumber)).size;

  // Pedidos por hora (últimas 24h)
  const ordersByHour: Record<number, number> = {};
  for (let i = 0; i < 24; i++) {
    ordersByHour[i] = 0;
  }
  todayOrders.forEach((order: any) => {
    const hour = new Date(order.timestamp).getHours();
    ordersByHour[hour]++;
  });

  return {
    totalOrders: todayOrders.length,
    totalItems,
    totalRevenue,
    uniqueTables,
    topDishes,
    ordersByHour,
    recentOrders: todayOrders.slice(-10).reverse(), // Últimos 10 pedidos
  };
}

/**
 * Busca todos os pedidos (todas as localizações) - apenas para super admin
 */
export async function getAllOrders() {
  const allKeys = await kv.getByPrefix('order_');
  return allKeys;
}