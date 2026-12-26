import type { ValorPublico } from "@/types/catalogo";

/** Muestras que caben en una tarjeta de celular sin partir la línea. */
const MAX_MUESTRAS = 5;

export interface ResumenColores {
  muestras: { id: number; hex: string }[];
  /** "+2" si no caben todas; "3 colores" si a alguno le falta la muestra. */
  texto: string;
  /** Para lectores de pantalla: "Colores: Negro, Marfil". */
  descripcion: string;
}

/** Colores de una tarjeta. `null` con uno solo: ya se ve en la foto. */
export function resumenColores(colores: ValorPublico[]): ResumenColores | null {
  if (colores.length < 2) return null;
  const descripcion = `Colores: ${colores.map(({ valor }) => valor).join(", ")}`;
  const muestras = colores.flatMap(({ id, colorHex }) =>
    colorHex ? [{ id, hex: colorHex }] : [],
  );
  if (muestras.length < colores.length) {
    return { muestras: [], texto: `${colores.length} colores`, descripcion };
  }
  const resto = muestras.length - MAX_MUESTRAS;
  return {
    muestras: muestras.slice(0, MAX_MUESTRAS),
    texto: resto > 0 ? `+${resto}` : "",
    descripcion,
  };
}
