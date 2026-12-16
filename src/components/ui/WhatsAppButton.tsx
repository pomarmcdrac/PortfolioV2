"use client";

import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "@/lib/site";
import { useLanguage } from "@/context/LanguageContext";

// Botón flotante para escribir por WhatsApp (no se muestra en el panel admin).
export default function WhatsAppButton() {
  const pathname = usePathname();
  const { language } = useLanguage();
  if (pathname?.startsWith("/admin")) return null;

  const text =
    language === "ES"
      ? "Hola Omar, vi tu sitio mcdrac.com y me interesa un proyecto."
      : "Hi Omar, I saw mcdrac.com and I'm interested in a project.";
  const label = language === "ES" ? "Escríbeme por WhatsApp" : "Message me on WhatsApp";

  return (
    <a
      href={`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="whatsapp-fab"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.11.56 4.17 1.62 5.99L4 29l8.27-2.16a12.1 12.1 0 0 0 3.77.6C22.68 27.44 28 22.08 28 15.47 28 8.86 22.68 3 16.04 3Zm0 22.24c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.9 1.28 1.31-4.77-.24-.39a9.9 9.9 0 0 1-1.52-5.27c0-5.5 4.5-9.98 10.04-9.98 5.53 0 9.95 4.49 9.95 10.46 0 5.5-4.44 10.29-9.17 10.29Zm5.5-7.47c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.22 1.36.19 1.88.12.57-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z" />
      </svg>
    </a>
  );
}
