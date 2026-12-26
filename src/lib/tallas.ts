import { slugify } from "@/lib/slug";
import type { ProductoResumen, TallaPublica } from "@/types/catalogo";

/** Una talla del filtro, con su nombre en la URL (`?talla=m,38`). */
export interface TallaFiltro extends TallaPublica {
  clave: string;
}

export interface GrupoTallas {
  /** "Talla" o "Talla (EU)". */
  titulo: string;
  tallas: TallaFiltro[];
}

/** El grupo solo aporta si no es obvio: "Talla (EU)" sí, "Talla (ALFA)" no. */
export const tituloDeGrupo = (nombre: string, grupo: string) =>
  ["GENERAL", "ALFA"].includes(grupo) ? nombre : `${nombre} (${grupo})`;

/**
 * Tallas de un listado, por grupo y en orden. La clave es el valor ("m"), con
 * el grupo delante solo si dos grupos lo comparten ("us-m", "br-m").
 */
export function tallasDeListado(productos: ProductoResumen[]): GrupoTallas[] {
  const porId = new Map<number, TallaPublica>();
  for (const { tallas } of productos) {
    for (const talla of tallas) porId.set(talla.id, talla);
  }
  const todas = [...porId.values()].sort(
    (a, b) => a.orden - b.orden || a.id - b.id,
  );
  const veces = new Map<string, number>();
  for (const { valor } of todas) {
    const clave = slugify(valor);
    veces.set(clave, (veces.get(clave) ?? 0) + 1);
  }

  const grupos = new Map<string, TallaFiltro[]>();
  for (const talla of todas) {
    const corta = slugify(talla.valor);
    const clave =
      veces.get(corta) === 1 ? corta : slugify(`${talla.grupo} ${talla.valor}`);
    grupos.set(talla.grupo, [
      ...(grupos.get(talla.grupo) ?? []),
      { ...talla, clave },
    ]);
  }
  // Letras primero, que es lo que más se usa; el resto, por nombre.
  return [...grupos]
    .sort(
      ([a], [b]) =>
        Number(b === "ALFA") - Number(a === "ALFA") || a.localeCompare(b),
    )
    .map(([grupo, tallas]) => ({
      titulo: tituloDeGrupo("Talla", grupo),
      tallas,
    }));
}

/** Ids elegidos en `?talla=`; lo que este listado no tiene se ignora. */
export function tallasDesdeUrl(
  grupos: GrupoTallas[],
  params: URLSearchParams,
): number[] {
  const pedidas = new Set((params.get("talla") ?? "").split(","));
  return grupos
    .flatMap(({ tallas }) => tallas)
    .filter(({ clave }) => pedidas.has(clave))
    .map(({ id }) => id);
}

export function aplicarTallasAUrl(elegidas: TallaFiltro[], url: URL): URL {
  // A mano: `searchParams` escribiría la coma como %2C.
  url.searchParams.delete("talla");
  if (elegidas.length > 0) {
    const talla = `talla=${elegidas.map(({ clave }) => clave).join(",")}`;
    url.search = url.search ? `${url.search}&${talla}` : talla;
  }
  return url;
}

/**
 * La talla con la que se abre la ficha desde el filtro: solo si no hay duda, es
 * decir, si la prenda tiene una sola de las elegidas.
 */
export function tallaParaFicha(
  producto: Pick<ProductoResumen, "tallas">,
  elegidas: number[],
): string | undefined {
  const suyas = producto.tallas.filter(({ id }) => elegidas.includes(id));
  return suyas.length === 1 ? slugify(suyas[0]!.valor) : undefined;
}
