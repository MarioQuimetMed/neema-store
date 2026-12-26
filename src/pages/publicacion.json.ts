import type { APIRoute } from "astro";
import { getCategorias, leidoEn } from "@/services/catalogo";

/**
 * De cuándo son los datos de esta publicación. El backend lo compara con el
 * último cambio del catálogo para saber si hay algo que publicar
 * (docs/BACKEND.md §2). `null` si la tienda se construyó con datos de ejemplo.
 */
export const GET: APIRoute = async () => {
  await getCategorias();
  return Response.json({ catalogoLeidoEn: leidoEn() });
};
