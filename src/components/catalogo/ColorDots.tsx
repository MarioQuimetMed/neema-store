import { resumenColores } from "@/lib/colores";
import type { ValorPublico } from "@/types/catalogo";

/**
 * Colores de la prenda en la tarjeta (DESIGN.md §ProductCard). Solo informan: la
 * tarjeta entera es un enlace. En `ProductCard.astro` sale como HTML, sin JS.
 */
export default function ColorDots({ colores }: { colores: ValorPublico[] }) {
  const resumen = resumenColores(colores);
  if (!resumen) return null;
  return (
    <p className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground tabular-nums">
      <span className="sr-only">{resumen.descripcion}</span>
      {resumen.muestras.map(({ id, hex }) => (
        <span
          key={id}
          aria-hidden="true"
          className="size-3.5 rounded-full ring-1 ring-black/20 ring-inset"
          style={{ backgroundColor: hex }}
        />
      ))}
      {resumen.texto && <span aria-hidden="true">{resumen.texto}</span>}
    </p>
  );
}
