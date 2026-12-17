import { PUBLIC_WHATSAPP_NUMBER } from "astro:env/client";

/** Enlace a WhatsApp de la tienda, o `null` si no hay número configurado. */
export function whatsappUrl(text?: string): string | null {
  const numero = PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!numero) return null;
  return `https://wa.me/${numero}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
