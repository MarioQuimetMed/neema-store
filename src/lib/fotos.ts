import { getImage, inferRemoteSize } from "astro:assets";
import type { FotoLigera } from "@/types/catalogo";

/**
 * Anchos que se generan de cada foto: tarjeta en celular, tarjeta grande, ficha
 * y foto ampliada. Más anchos son más archivos (docs/adr/0003).
 */
const ANCHOS = [320, 640, 960, 1600];
/** Ancho de `src`, para navegadores que no leen `srcset`. */
const ANCHO_BASE = 960;
const CALIDAD = 78;

const generadas = new Map<string, Promise<FotoLigera | null>>();

/**
 * Versiones livianas (WebP) de una foto del catálogo, creadas en el build. Solo
 * se usa en código que corre en el build, no en islas. `null` si no se puede
 * leer: quien llama muestra la original, y una foto rota no impide publicar.
 */
export function fotoLigera(url: string): Promise<FotoLigera | null> {
  let foto = generadas.get(url);
  if (!foto) {
    foto = generar(url);
    generadas.set(url, foto);
  }
  return foto;
}

async function generar(url: string): Promise<FotoLigera | null> {
  // Las fotos de ejemplo son SVG incrustados (data:): no hay nada que reducir.
  if (!url.startsWith("http")) return null;
  try {
    const { width, height } = await inferRemoteSize(url);
    // Nunca más ancha que la original: solo pesaría más.
    const widths = ANCHOS.filter((ancho) => ancho < width);
    if (widths.length < ANCHOS.length) widths.push(width);
    const base = Math.min(ANCHO_BASE, width);
    const imagen = await getImage({
      src: url,
      width: base,
      height: Math.round((base * height) / width),
      widths,
      format: "webp",
      quality: CALIDAD,
    });
    return { src: imagen.src, srcset: imagen.srcSet.attribute };
  } catch (error) {
    console.warn(
      `[fotos] Se publica la original de ${url}: ${error instanceof Error ? error.message : String(error)}`,
    );
    return null;
  }
}
