import type { APIRoute } from "astro";
import { mapLimit } from "@/lib/async";
import { fotoLigera } from "@/lib/fotos";
import { getProductos } from "@/services/catalogo";
import type { FotosLigeras } from "@/types/catalogo";

/**
 * Versiones livianas de las portadas, por URL original. La búsqueda recibe de la
 * API las originales y aquí encuentra las creadas en el build (docs/adr/0003).
 */
export const GET: APIRoute = async () => {
  const fotos: FotosLigeras = {};
  await mapLimit(await getProductos(), 8, async ({ imagenUrl }) => {
    const ligera = imagenUrl && (await fotoLigera(imagenUrl));
    if (ligera) fotos[imagenUrl] = ligera;
  });
  return Response.json(fotos);
};
