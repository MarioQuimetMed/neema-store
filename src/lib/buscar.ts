import { PUBLIC_USE_MOCKS } from "astro:env/client";
import { apiGet } from "@/lib/api";
import type { Page } from "@/types/api";
import type { ProductoResumen } from "@/types/catalogo";

/** Resultados por página: 6 filas de 4 en escritorio, como los listados. */
const RESULTADOS = 24;

/** Máximo que acepta `search` en `GET /catalogo/producto`. */
export const MAX_BUSQUEDA = 100;

/** Busca prendas por nombre o marca, más nuevas primero (docs/PAGES.md §5.5). */
export async function buscarProductos(
  termino: string,
  page: number,
  signal: AbortSignal,
): Promise<Page<ProductoResumen>> {
  if (PUBLIC_USE_MOCKS) return buscarEnMocks(termino, page);
  const params = new URLSearchParams({
    search: termino,
    page: String(page),
    limit: String(RESULTADOS),
  });
  return apiGet<Page<ProductoResumen>>(`/catalogo/producto?${params}`, {
    signal,
  });
}

/** Misma forma que la API. Import dinámico: los mocks no pesan en producción. */
async function buscarEnMocks(
  termino: string,
  page: number,
): Promise<Page<ProductoResumen>> {
  const { mockProductos } = await import("@/mocks/productos");
  const buscado = termino.toLowerCase();
  const todos = mockProductos.filter((p) =>
    [p.nombre, p.marca].some((t) => t?.toLowerCase().includes(buscado)),
  );
  const pageCount = Math.ceil(todos.length / RESULTADOS);
  return {
    data: todos.slice((page - 1) * RESULTADOS, page * RESULTADOS),
    meta: {
      page,
      limit: RESULTADOS,
      itemCount: todos.length,
      pageCount,
      hasPreviousPage: page > 1,
      hasNextPage: page < pageCount,
    },
  };
}
