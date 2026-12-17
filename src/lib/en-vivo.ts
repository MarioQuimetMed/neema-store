import { apiGet } from "@/lib/api";
import type { VarianteEnVivo } from "@/types/catalogo";

/** Máximo de ids por petición que acepta `GET /catalogo/variante`. */
const MAX_IDS = 50;

/**
 * Precio y disponibilidad actuales de varias variantes (docs/BACKEND.md §4.3).
 * Las variantes que ya no son visibles no vienen en la respuesta: quien llama
 * las trata como "ya no disponible". Sin `credentials`: GET público sin cookies.
 */
export async function getVariantesEnVivo(
  ids: number[],
  signal?: AbortSignal,
): Promise<Map<number, VarianteEnVivo>> {
  const unicos = [...new Set(ids)];
  const lotes: number[][] = [];
  for (let i = 0; i < unicos.length; i += MAX_IDS)
    lotes.push(unicos.slice(i, i + MAX_IDS));
  const respuestas = await Promise.all(
    lotes.map((lote) =>
      apiGet<VarianteEnVivo[]>(`/catalogo/variante?ids=${lote.join(",")}`, {
        signal,
      }),
    ),
  );
  return new Map(respuestas.flat().map((v) => [v.id, v]));
}
