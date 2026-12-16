// Datos públicos del negocio en un solo lugar. Los usan los metadatos,
// los datos estructurados (JSON-LD), el sitemap y /llms.txt, para que
// buscadores y agentes de IA lean siempre la misma información.

export const SITE_URL = "https://www.mcdrac.com";
export const SITE_NAME = "McDrac";
export const OWNER_NAME = "Omar Morales";
export const CITY = "Guadalajara";
export const REGION = "Jalisco";
export const PHONE = "+52 33 4769 1527";
export const WHATSAPP_URL = "https://wa.me/523347691527";
export const PRICE_FROM = "$500 MXN";

export const SITE_DESCRIPTION =
  "McDrac es el estudio de desarrollo de software de Omar Morales en Guadalajara, Jalisco: apps móviles, sistemas web, cotizadores, tiendas en línea y automatizaciones a la medida para negocios en Guadalajara, todo México y Latinoamérica. Precios desde $500 MXN.";

export const SOCIAL_LINKS = [
  "https://github.com/pomarmcdrac",
  "https://linkedin.com/in/omaramorales",
];

export const SERVICES = [
  {
    name: "Sistemas y paneles a la medida",
    description:
      "Cotizadores, inventarios, CRMs y paneles administrativos para dejar de depender de Excel y WhatsApp. Cotizaciones y PDFs automáticos, clientes e inventario en un solo lugar, accesos por roles.",
  },
  {
    name: "Apps móviles para iOS y Android",
    description:
      "Apps con Flutter: un solo desarrollo para iOS y Android, notificaciones y pagos integrados, publicación en App Store y Google Play.",
  },
  {
    name: "Sitios web, tiendas en línea y pagos",
    description:
      "Landing pages que venden, tiendas en línea y pagos con Stripe o PayPal, con SEO y alto rendimiento.",
  },
  {
    name: "Automatización e IoT",
    description:
      "Firmware a la medida (ESP32), control en tiempo real con MQTT o WebSockets, integración con Home Assistant, sensores y actuadores.",
  },
];

export const PRODUCTS = [
  {
    name: "Mcdrac Quoter",
    url: "https://quoter.mcdrac.com",
    category: "BusinessApplication",
    description:
      "SaaS multi-negocio para cotizar al instante: calcula precios, organiza clientes e inventario y genera PDFs profesionales con la marca del negocio.",
  },
  {
    name: "Invitaciones de boda digitales",
    url: "https://boda.mcdrac.com",
    category: "LifestyleApplication",
    description:
      "Una invitación personal por invitado que se envía por WhatsApp, confirma asistencia en un toque y muestra la lista de confirmados en tiempo real.",
  },
];

export const TECH = [
  "Flutter",
  "Next.js",
  "React",
  "NestJS",
  "Node.js",
  "TypeScript",
  "Supabase",
  "Firebase",
  "PostgreSQL",
  "ESP32",
  "MQTT",
];

/** Preguntas frecuentes en español: se publican como FAQPage en JSON-LD y en /llms.txt. */
export const FAQ_ES = [
  {
    q: "¿Cuánto cuesta desarrollar una app o un sistema a la medida?",
    a: "Los proyectos empiezan desde $500 MXN y el precio final depende del alcance. Después de una llamada de diagnóstico de 30 minutos sin costo, envío por escrito una propuesta con alcance, tiempos y precio claros antes de escribir una línea de código.",
  },
  {
    q: "¿Cuánto tiempo tarda un proyecto?",
    a: "Depende de lo que necesites. La propuesta incluye un calendario y durante el desarrollo ves avances funcionando cada semana para dar retroalimentación.",
  },
  {
    q: "¿Qué tipo de negocios atiendes?",
    a: "Pequeñas y medianas empresas: talleres, distribuidoras, consultorios, tiendas en línea, restaurantes, bodas y eventos, fabricantes y servicios profesionales.",
  },
  {
    q: "¿Dónde estás y trabajas a distancia?",
    a: "Estoy en Guadalajara, Jalisco. Trabajo con negocios de Guadalajara en persona o por videollamada, y con todo México y Latinoamérica a distancia. Puedes escribirme por WhatsApp al 33 4769 1527 o agendar una llamada en mcdrac.com/booking.",
  },
  {
    q: "¿Puedes conectar mi sistema con WhatsApp y pagos en línea?",
    a: "Sí. Por ejemplo, el sistema de NutriChips convierte pedidos de WhatsApp en notas de venta automáticamente, y las tiendas y apps pueden cobrar con Stripe o PayPal.",
  },
  {
    q: "¿Qué pasa después del lanzamiento?",
    a: "Publicamos juntos, capacito a tu equipo y sigo disponible para soporte y mejoras.",
  },
];
