import { PUBLIC_USE_MOCKS } from "astro:env/client";
import { ApiError, apiGet } from "@/lib/api";
import { completar } from "@/lib/resumen";
import { mockCategorias } from "@/mocks/categorias";
import { mockFichas, mockProductos } from "@/mocks/productos";
import type { Page } from "@/types/api";
import type {
  CategoriaPublica,
  ProductoPublico,
  ProductoResumen,
} from "@/types/catalogo";

/** Reintentos en el build: Render (plan free) puede estar dormido. */
const BUILD_RETRIES = 3;
/** Máximo que acepta la API por página. */
const API_PAGE_SIZE = 50;

let primeraLectura: Date | undefined;

/**
 * Cuándo se empezó a leer el catálogo (ISO), o `null` con datos de ejemplo. Se
 * toma antes de la primera petición: un cambio hecho durante el build queda
 * como pendiente de publicar.
 */
export function leidoEn(): string | null {
  return PUBLIC_USE_MOCKS ? null : (primeraLectura?.toISOString() ?? null);
}

/**
 * En el build cada recurso se pide una sola vez y lo comparten todas las
 * páginas; en dev se pide en cada render para ver los cambios del backend.
 */
function cached<T>(load: () => Promise<T>): () => Promise<T> {
  let promise: Promise<T> | undefined;
  return () => {
    primeraLectura ??= new Date();
    if (import.meta.env.DEV) return load();
    promise ??= load().catch((error: unknown) => {
      promise = undefined;
      throw error;
    });
    return promise;
  };
}

const retries = import.meta.env.DEV ? 0 : BUILD_RETRIES;

/** Árbol de categorías visibles. */
export const getCategorias = cached<CategoriaPublica[]>(() =>
  PUBLIC_USE_MOCKS
    ? Promise.resolve(mockCategorias)
    : apiGet<CategoriaPublica[]>("/catalogo/categoria", { retries }),
);

/**
 * Todos los productos visibles, más nuevos primero. La API pagina de 50 en 50:
 * se recorren todas las páginas (docs/BACKEND.md §4.4 propone un listado ligero).
 */
export const getProductos = cached<ProductoResumen[]>(async () => {
  if (PUBLIC_USE_MOCKS) return mockProductos;
  const productos: ProductoResumen[] = [];
  for (let page = 1; ; page++) {
    const { data, meta } = await apiGet<Page<ProductoResumen>>(
      `/catalogo/producto?limit=${API_PAGE_SIZE}&page=${page}`,
      { retries },
    );
    productos.push(...data.map(completar));
    if (!meta.hasNextPage) return productos;
  }
});

/** Productos por página en los listados: 6 filas de 4 en escritorio (docs/PAGES.md §2). */
export const LISTADO_PAGE_SIZE = 24;

const fichas = new Map<string, Promise<ProductoPublico>>();

/** Ficha completa de un producto visible. */
export function getProducto(slug: string): Promise<ProductoPublico> {
  if (PUBLIC_USE_MOCKS) {
    const ficha = mockFichas.find((p) => p.slug === slug);
    return ficha
      ? Promise.resolve(ficha)
      : Promise.reject(new ApiError(404, "Producto no encontrado"));
  }
  const load = () =>
    apiGet<ProductoPublico>(`/catalogo/producto/${encodeURIComponent(slug)}`, {
      retries,
    });
  if (import.meta.env.DEV) return load();
  let ficha = fichas.get(slug);
  if (!ficha) {
    ficha = load();
    fichas.set(slug, ficha);
  }
  return ficha;
}
