import { PUBLIC_USE_MOCKS } from "astro:env/client";
import { apiGet } from "@/lib/api";
import { completar } from "@/lib/resumen";
import type { Page } from "@/types/api";
import type {
  FotoLigera,
  FotosLigeras,
  ProductoResumen,
} from "@/types/catalogo";

/** Resultados por página: 6 filas de 4 en escritorio, como los listados. */
const RESULTADOS = 24;

/** Máximo que acepta `search` en `GET /catalogo/producto`. */
export const MAX_BUSQUEDA = 100;

export interface FiltroProductos {
  /** Nombre, marca, categoría, color o talla (docs/PAGES.md §5.5). */
  search?: string;
  /** Slug; incluye sus subcategorías. */
  categoria?: string;
  /** Ids de talla: prendas con stock en alguna. */
  tallas?: number[];
}

/** Una prenda encontrada, con su portada liviana si ya se publicó. */
export interface Resultado extends ProductoResumen {
  foto?: FotoLigera;
}

/** Prendas que cumplen el filtro ahora mismo, más nuevas primero. */
export async function pedirProductos(
  { search, categoria, tallas }: FiltroProductos,
  page: number,
  signal: AbortSignal,
): Promise<Page<Resultado>> {
  if (PUBLIC_USE_MOCKS)
    return filtrarMocks({ search, categoria, tallas }, page);
  const params = new URLSearchParams({
    page: String(page),
    limit: String(RESULTADOS),
  });
  if (search) params.set("search", search);
  if (categoria) params.set("categoria", categoria);
  if (tallas) params.set("talla", tallas.join(","));
  const [fotos, { data, meta }] = await Promise.all([
    getFotos(),
    apiGet<Page<ProductoResumen>>(`/catalogo/producto?${params}`, { signal }),
  ]);
  return {
    data: data.map((p) => ({
      ...completar(p),
      foto: p.imagenUrl ? fotos[p.imagenUrl] : undefined,
    })),
    meta,
  };
}

let fotosLigeras: Promise<FotosLigeras> | undefined;

/** Portadas livianas del build. Si fallan, se muestran las originales. */
function getFotos(): Promise<FotosLigeras> {
  fotosLigeras ??= fetch("/fotos.json", { signal: AbortSignal.timeout(4000) })
    .then((r) => (r.ok ? (r.json() as Promise<FotosLigeras>) : {}))
    .catch(() => {
      fotosLigeras = undefined;
      return {};
    });
  return fotosLigeras;
}

/** Misma forma que la API. Import dinámico: los mocks no pesan en producción. */
async function filtrarMocks(
  filtro: FiltroProductos,
  page: number,
): Promise<Page<Resultado>> {
  const { filtrarEjemplos } = await import("@/mocks/buscar");
  const todos = filtrarEjemplos(filtro);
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
