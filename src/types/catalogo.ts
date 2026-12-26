/*
 * DTO públicos del catálogo (neema-backend/src/modules/tienda/catalogo-publico).
 * Ver docs/BACKEND.md §2.
 */

/** Nodo del árbol de categorías visibles (hasta 3 niveles). */
export interface CategoriaPublica {
  id: number;
  nombre: string;
  /** Único en todo el catálogo; no cambia al renombrar. */
  slug: string;
  descripcion: string | null;
  hijos: CategoriaPublica[];
}

export interface CategoriaResumen {
  nombre: string;
  slug: string;
}

export interface TallaPublica {
  /** Id del valor: es lo que recibe `?talla=` en la API. */
  id: number;
  valor: string;
  /** "ALFA", "US", "EU"… */
  grupo: string;
  /** Posición dentro de su grupo. */
  orden: number;
}

/** Tarjeta de producto: GET /catalogo/producto. */
export interface ProductoResumen {
  id: number;
  nombre: string;
  slug: string;
  marca: string | null;
  categoria: CategoriaResumen;
  /** Rango del precio de venta (BOB) entre sus variantes visibles. */
  precioDesde: number;
  precioHasta: number;
  /** Alguna variante visible tiene stock en un almacén activo. */
  disponible: boolean;
  imagenUrl: string | null;
  /** Tallas de sus variantes visibles, con o sin stock. */
  tallas: TallaPublica[];
  /** Colores de sus variantes visibles, con o sin stock. */
  colores: ValorPublico[];
}

export interface ValorPublico {
  id: number;
  valor: string;
  colorHex: string | null;
}

export interface OpcionPublica {
  id: number;
  /** "COLOR" | "TALLA" */
  codigo: string;
  nombre: string;
  /** "GENERAL" en colores; "US", "EU", "ALFA"… en tallas. */
  grupo: string;
  valores: ValorPublico[];
}

export interface VariantePublica {
  id: number;
  sku: string;
  disponible: boolean;
  precio: number;
  /** Un id de valor por opción, en el orden de `opciones`. */
  valoresIds: number[];
}

/** `GET /catalogo/variante?ids=`: lo que cambia sin rebuild. */
export type VarianteEnVivo = Pick<
  VariantePublica,
  "id" | "precio" | "disponible"
>;

export interface ImagenPublica {
  url: string;
  textoAlternativo: string | null;
  /** null = imagen general; si no, la del color. */
  opcionValorId: number | null;
}

/** Versiones livianas de una foto, creadas en el build (`lib/fotos.ts`). */
export interface FotoLigera {
  src: string;
  srcset: string;
}

/** `/fotos.json`: versiones livianas de las portadas, por URL original. */
export type FotosLigeras = Partial<Record<string, FotoLigera>>;

/** Imagen de la ficha con sus versiones livianas (`null`: se usa la original). */
export interface ImagenFicha extends ImagenPublica {
  foto: FotoLigera | null;
}

/** Ficha de producto: GET /catalogo/producto/:slug. */
export interface ProductoPublico extends Omit<
  ProductoResumen,
  "imagenUrl" | "tallas" | "colores"
> {
  descripcion: string | null;
  especificaciones: Record<string, string> | null;
  guiaTallas: string | null;
  opciones: OpcionPublica[];
  variantes: VariantePublica[];
  imagenes: ImagenPublica[];
}

/** La ficha tal como la recibe la isla `ProductDetail`. */
export interface ProductoFicha extends ProductoPublico {
  imagenes: ImagenFicha[];
}
