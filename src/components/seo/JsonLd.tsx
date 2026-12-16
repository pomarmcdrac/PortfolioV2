// Inserta datos estructurados schema.org en el HTML del servidor, donde
// Google, Bing y los agentes de IA los leen sin ejecutar JavaScript.
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
