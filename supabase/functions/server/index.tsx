import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";

const app = new Hono();

// Supabase KV
const kv = await Deno.openKv();

// CORS aberto para todas as origens
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization", "apikey"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    maxAge: 86400,
  }),
);

// Health check
app.get("/make-server-70e6c27c/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});

// GET /leads - Retorna todos os leads do KV Store
app.get("/make-server-70e6c27c/leads", async (c) => {
  try {
    console.log("[GET /leads] Buscando leads do KV Store...");
    
    // Lista todas as chaves que começam com "lead"
    const entries = kv.list({ prefix: ["lead"] });
    
    const leadsArray = [];
    for await (const entry of entries) {
      leadsArray.push({
        id: entry.key[1] as string,
        ...(entry.value as Record<string, unknown>),
      });
    }

    console.log(`[GET /leads] Retornando ${leadsArray.length} leads`);
    return c.json({ leads: leadsArray });
  } catch (error) {
    console.error("[GET /leads] Erro:", error);
    return c.json({ 
      error: "Failed to fetch leads",
      message: error instanceof Error ? error.message : String(error),
      leads: [] 
    }, 500);
  }
});

// POST /leads - Salva um lead no KV Store
app.post("/make-server-70e6c27c/leads", async (c) => {
  try {
    const body = await c.req.json();

    const leadId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const leadData = {
      ...body,
      createdAt: body.createdAt || new Date().toISOString(),
    };

    await kv.set(["lead", leadId], leadData);

    console.log(`[POST /leads] Lead salvo: ${leadId}`);
    return c.json({ success: true, id: leadId });
  } catch (error) {
    console.error("[POST /leads] Erro:", error);
    return c.json({ error: "Failed to save lead" }, 500);
  }
});

// Webhook proxy — encaminha leads para o n8n
app.post("/make-server-70e6c27c/webhook-proxy", async (c) => {
  const N8N_URL = "https://grupokaptar-n8n.pqk4py.easypanel.host/webhook/site";

  let body: Record<string, unknown> = {};

  try {
    body = await c.req.json();
  } catch {
    return c.json({ success: false, error: "Invalid JSON body" }, 400);
  }

  console.log("[webhook-proxy] Received lead:", JSON.stringify(body));

  const webhookPromise = fetch(N8N_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
    .then(async (res) => {
      const text = await res.text();
      console.log(`[webhook-proxy] n8n responded: ${res.status} — ${text}`);
    })
    .catch((err) => {
      console.error("[webhook-proxy] n8n fetch error:", err);
    });

  await Promise.race([
    webhookPromise,
    new Promise((resolve) => setTimeout(resolve, 8000)),
  ]);

  return c.json({ success: true });
});

// Fallback para qualquer outra rota
app.all("*", (c) => {
  return c.json({ error: "Not found" }, 404);
});

Deno.serve(app.fetch);