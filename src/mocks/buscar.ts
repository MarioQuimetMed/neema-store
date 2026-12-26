import { mockCategorias } from "@/mocks/categorias";
import { mockFichas, mockProductos } from "@/mocks/productos";
import { aplanar, slugsDeRama } from "@/lib/categorias";
import type { FiltroProductos } from "@/lib/buscar";
import type { CategoriaPublica, ProductoResumen } from "@/types/catalogo";

/*
 * Imita la búsqueda del backend (neema-backend, `busqueda.helper.ts`) sobre los
 * datos de ejemplo: todas las palabras, sin distinguir tildes, plurales ni
 * género, en nombre, marca, categoría, color y talla.
 */

const VACIAS = new Set(
  "a con de del el en la las los para por sin un una y".split(" "),
);

const palabrasDe = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

function raizDe(palabra: string): string {
  if (/\d/.test(palabra)) return palabra;
  const recortar = (texto: string, final: RegExp) => {
    const corto = texto.replace(final, "");
    return corto.length >= 3 ? corto : texto;
  };
  return recortar(recortar(palabra, /s$/), /[aeo]$/);
}

/** Nombres de la categoría y sus superiores. */
function rutaDe(slug: string, arbol: CategoriaPublica[]): string[] {
  for (const c of arbol) {
    if (c.slug === slug) return [c.nombre];
    const resto = rutaDe(slug, c.hijos);
    if (resto.length > 0) return [c.nombre, ...resto];
  }
  return [];
}

export function buscarEnEjemplos(termino: string): ProductoResumen[] {
  const palabras = palabrasDe(termino);
  const utiles = palabras.filter((p) => !VACIAS.has(p));
  const buscadas = (utiles.length > 0 ? utiles : palabras).slice(0, 8);
  if (buscadas.length === 0) return [];

  return mockProductos.filter((producto) => {
    const ficha = mockFichas.find((f) => f.id === producto.id)!;
    const texto = palabrasDe(
      [
        producto.nombre,
        producto.marca,
        ...rutaDe(producto.categoria.slug, mockCategorias),
        ...ficha.opciones.flatMap((o) => o.valores.map((v) => v.valor)),
      ].join(" "),
    );
    return buscadas.every((buscada) =>
      buscada.length < 3 || /^\d+$/.test(buscada)
        ? texto.includes(buscada)
        : texto.some((t) => t.startsWith(raizDe(buscada))),
    );
  });
}

/** Como `GET /catalogo/producto` con `search`, `categoria` y `talla`. */
export function filtrarEjemplos({
  search,
  categoria,
  tallas,
}: FiltroProductos): ProductoResumen[] {
  const raiz = aplanar(mockCategorias).find((c) => c.slug === categoria);
  const rama = raiz && slugsDeRama(raiz);
  return (search ? buscarEnEjemplos(search) : mockProductos).filter(
    ({ id, categoria: suya }) =>
      (!rama || rama.has(suya.slug)) &&
      (!tallas ||
        mockFichas
          .find((f) => f.id === id)!
          .variantes.some(
            (v) =>
              v.disponible &&
              v.valoresIds.some((valor) => tallas.includes(valor)),
          )),
  );
}
