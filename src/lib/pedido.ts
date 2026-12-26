import { PUBLIC_USE_MOCKS } from "astro:env/client";
import { getVariantesEnVivo } from "@/lib/en-vivo";
import { formatPrecio } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import type { BagLine } from "@/stores/bag";

/** Pasado este tiempo (Render dormido) se pide igual, con precios por confirmar. */
const REVISION_TIMEOUT = 6000;

export interface Cambio {
  tipo: "precio" | "agotado" | "retirado" | "disponible";
  precioAnterior?: number;
}

export interface Revision {
  lines: BagLine[];
  /** Cambios por varianteId, para mostrarlos en cada línea. */
  cambios: Map<number, Cambio>;
}

/**
 * Revalida precio y disponibilidad de la bolsa en vivo (ADR 0002), con una sola
 * petición para todas las líneas. Devuelve `null` si la API no respondió.
 */
export async function revisarBolsa(lines: BagLine[]): Promise<Revision | null> {
  if (lines.length === 0) return { lines, cambios: new Map() };
  // Con datos de prueba no hay backend contra el que revisar.
  if (PUBLIC_USE_MOCKS) return { lines, cambios: new Map() };

  const controller = new AbortController();
  const limite = window.setTimeout(() => controller.abort(), REVISION_TIMEOUT);
  try {
    // Las variantes que ya no son visibles no vienen: se retiraron de la tienda.
    const variantes = await getVariantesEnVivo(
      lines.map((l) => l.varianteId),
      controller.signal,
    );

    const cambios = new Map<number, Cambio>();
    const revisadas = lines.map((line) => {
      const variante = variantes.get(line.varianteId);
      const agotado = !variante?.disponible;
      if (!variante && !line.agotado)
        cambios.set(line.varianteId, { tipo: "retirado" });
      else if (agotado && !line.agotado)
        cambios.set(line.varianteId, { tipo: "agotado" });
      else if (!agotado && line.agotado)
        cambios.set(line.varianteId, { tipo: "disponible" });
      else if (variante && variante.precio !== line.precio) {
        cambios.set(line.varianteId, {
          tipo: "precio",
          precioAnterior: line.precio,
        });
      }
      return { ...line, agotado, precio: variante?.precio ?? line.precio };
    });
    return { lines: revisadas, cambios };
  } catch {
    return null;
  } finally {
    window.clearTimeout(limite);
  }
}

const detalle = (l: BagLine) =>
  [l.nombre, l.valores.join(" / ")].filter(Boolean).join(" — ");

/** Consulta por prendas agotadas, cuando en la bolsa no queda nada que pedir. */
export function mensajeConsulta(lines: BagLine[]): string {
  return [
    "Hola NEEMA, me interesan estas prendas que aparecen agotadas:",
    "",
    ...lines.map((l) => `- ${detalle(l)} (SKU: ${l.sku})`),
    "",
    "¿Van a volver o tienen algo parecido?",
  ].join("\n");
}

/** Mensaje del pedido (docs/PAGES.md §5.6): texto plano, legible por quien atiende. */
export function mensajePedido(
  lines: BagLine[],
  opciones: { porConfirmar?: boolean } = {},
): string {
  const pedido = lines.filter((l) => !l.agotado);
  const agotadas = lines.filter((l) => l.agotado);
  const total = pedido.reduce((suma, l) => suma + l.precio * l.cantidad, 0);

  const partes = [
    "Hola NEEMA, quiero hacer este pedido:",
    "",
    ...pedido.flatMap((l, i) => [
      `${i + 1}. ${detalle(l)} — x${l.cantidad} — ${formatPrecio(l.precio * l.cantidad)}`,
      `   SKU: ${l.sku}`,
    ]),
    "",
    `Total: ${formatPrecio(total)}${opciones.porConfirmar ? " (precios por confirmar)" : ""}`,
  ];
  if (agotadas.length > 0) {
    partes.push("", "Si vuelven a tener stock, también me interesa:");
    partes.push(...agotadas.map((l) => `- ${detalle(l)} (SKU: ${l.sku})`));
  }
  partes.push("", "¿Me confirman la disponibilidad y la forma de pago?");
  // El formato de moneda usa espacio duro; WhatsApp lo muestra mejor como espacio.
  return partes.join("\n").replace(/\u00a0/g, " ");
}

export function urlConsulta(lines: BagLine[]): string | null {
  return whatsappUrl(mensajeConsulta(lines));
}

export function urlPedido(
  lines: BagLine[],
  opciones?: { porConfirmar?: boolean },
): string | null {
  return whatsappUrl(mensajePedido(lines, opciones));
}
