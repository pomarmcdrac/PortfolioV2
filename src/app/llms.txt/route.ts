import { getBlogs } from "@/lib/api";
import {
  CITY,
  FAQ_ES,
  PHONE,
  PRICE_FROM,
  WHATSAPP_URL,
  OWNER_NAME,
  PRODUCTS,
  SERVICES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  TECH,
} from "@/lib/site";

// /llms.txt: resumen en Markdown pensado para agentes de IA (llmstxt.org).
export const revalidate = 3600;

export async function GET() {
  const posts = (await getBlogs()).filter((p) => p?.slug && p.published !== false);

  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `${SITE_NAME} lo dirige ${OWNER_NAME}, desarrollador full stack. El cliente trabaja directo con él, de la idea a producción. La primera llamada de diagnóstico (30 minutos) no tiene costo y se agenda en ${SITE_URL}/booking.`,
    "",
    "## Contacto y precios",
    "",
    `- Ubicación: ${CITY}, Jalisco, México. Atiende en persona en ${CITY} y a distancia en todo México y Latinoamérica.`,
    `- WhatsApp / teléfono: ${PHONE} (${WHATSAPP_URL})`,
    `- Precios: desde ${PRICE_FROM}; el precio final depende del alcance y se entrega por escrito antes de empezar.`,
    `- Agendar llamada gratis: ${SITE_URL}/booking`,
    "",
    "## Servicios",
    "",
    ...SERVICES.map((s) => `- **${s.name}**: ${s.description}`),
    "",
    "## Productos en producción",
    "",
    ...PRODUCTS.map((p) => `- [${p.name}](${p.url}): ${p.description}`),
    "- NutriChips (cliente, sistema privado): app a la medida (PWA) para un fabricante de snacks que convierte pedidos de WhatsApp en notas de venta, imprime tickets por Bluetooth y controla cobranza, inventario, materia prima, merma y rutas.",
    "",
    "## Cómo se trabaja",
    "",
    "1. Llamada de diagnóstico sin costo (30 minutos).",
    "2. Propuesta por escrito con alcance, tiempos y precio antes de empezar.",
    "3. Desarrollo con avances visibles cada semana.",
    "4. Lanzamiento, capacitación del equipo y soporte.",
    "",
    "## Tecnologías",
    "",
    TECH.join(", "),
    "",
    "## Preguntas frecuentes",
    "",
    ...FAQ_ES.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Enlaces",
    "",
    `- [Sitio](${SITE_URL}): servicios, casos reales y contacto`,
    `- [Agendar llamada gratis](${SITE_URL}/booking)`,
    `- [Blog](${SITE_URL}/blog)`,
    ...posts.map((p) => `- [${p.titleEs || p.title}](${SITE_URL}/blog/${p.slug})`),
    ...SOCIAL_LINKS.map((u) => `- ${u}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
