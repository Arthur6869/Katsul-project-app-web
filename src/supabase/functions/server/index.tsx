import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import * as admin from "./admin.tsx";
import { generateSalesReport } from "./pdf-generator.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-51e07a6a/health", (c) => {
  return c.json({ status: "ok" });
});

// ============================================
// ADMIN ENDPOINTS
// ============================================

/**
 * POST /make-server-51e07a6a/admin/login
 * Autentica administrador por unidade
 */
app.post("/make-server-51e07a6a/admin/login", async (c) => {
  try {
    const { location, password } = await c.req.json();

    if (!location || !password) {
      return c.json({ error: 'Location and password are required' }, 400);
    }

    const isAuthenticated = await admin.authenticateAdmin(location, password);

    if (!isAuthenticated) {
      return c.json({ error: 'Invalid credentials' }, 401);
    }

    return c.json({ 
      success: true, 
      location,
      message: 'Authentication successful'
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return c.json({ error: `Authentication error: ${error}` }, 500);
  }
});

/**
 * POST /make-server-51e07a6a/orders
 * Salva um novo pedido
 */
app.post("/make-server-51e07a6a/orders", async (c) => {
  try {
    const orderData = await c.req.json();

    if (!orderData.location || !orderData.tableNumber || !orderData.items || !orderData.total) {
      return c.json({ error: 'Missing required order data' }, 400);
    }

    const order = await admin.saveOrder(orderData);

    return c.json({ 
      success: true, 
      order,
      message: 'Order saved successfully'
    });
  } catch (error) {
    console.error('Save order error:', error);
    return c.json({ error: `Error saving order: ${error}` }, 500);
  }
});

/**
 * GET /make-server-51e07a6a/admin/stats/:location
 * Busca estatísticas do dashboard para uma localização
 */
app.get("/make-server-51e07a6a/admin/stats/:location", async (c) => {
  try {
    const location = c.req.param('location');

    if (!location) {
      return c.json({ error: 'Location is required' }, 400);
    }

    const stats = await admin.getDashboardStats(location);

    return c.json({ 
      success: true, 
      stats
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return c.json({ error: `Error fetching stats: ${error}` }, 500);
  }
});

/**
 * GET /make-server-51e07a6a/admin/orders/:location
 * Busca todos os pedidos de uma localização
 */
app.get("/make-server-51e07a6a/admin/orders/:location", async (c) => {
  try {
    const location = c.req.param('location');

    if (!location) {
      return c.json({ error: 'Location is required' }, 400);
    }

    const orders = await admin.getOrdersByLocation(location);

    return c.json({ 
      success: true, 
      orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return c.json({ error: `Error fetching orders: ${error}` }, 500);
  }
});

/**
 * GET /make-server-51e07a6a/admin/generate-pdf/:location
 * Gera um relatório de vendas em PDF para uma localização
 */
app.get("/make-server-51e07a6a/admin/generate-pdf/:location", async (c) => {
  try {
    const location = c.req.param('location');

    if (!location) {
      return c.json({ error: 'Location is required' }, 400);
    }

    // Busca as estatísticas
    const stats = await admin.getDashboardStats(location);

    // Mapeia o nome da localização
    const locationNames: Record<string, string> = {
      'aguas-claras': 'Águas Claras',
      'sudoeste': 'Sudoeste',
      'asa-norte': 'Asa Norte',
      'asa-sul': 'Asa Sul',
      'asa-sul-402': 'Asa Sul 402',
    };

    const locationName = locationNames[location] || location;

    // Gera o PDF
    const pdfBuffer = await generateSalesReport({
      locationName,
      stats
    });

    // Retorna o PDF como blob
    return new Response(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Relatorio_Vendas_${locationName.replace(/\s/g, '_')}.pdf"`,
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Generate PDF error:', error);
    return c.json({ error: `Error generating PDF: ${error}` }, 500);
  }
});

Deno.serve(app.fetch);