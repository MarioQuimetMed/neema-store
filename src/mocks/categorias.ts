import type { CategoriaPublica } from "@/types/catalogo";

/** Datos de ejemplo con la forma de GET /catalogo/categoria (PUBLIC_USE_MOCKS). */
let id = 0;
const cat = (
  nombre: string,
  slug: string,
  hijos: CategoriaPublica[] = [],
): CategoriaPublica => ({
  id: ++id,
  nombre,
  slug,
  descripcion: null,
  hijos,
});

export const mockCategorias: CategoriaPublica[] = [
  cat("Mujer", "mujer", [
    cat("Vestidos", "vestidos"),
    cat("Blusas", "blusas"),
    cat("Pantalones", "pantalones-mujer", [
      cat("Jeans", "jeans-mujer"),
      cat("Sastre", "sastre-mujer"),
    ]),
  ]),
  cat("Hombre", "hombre", [
    cat("Poleras", "poleras", [
      cat("Manga corta", "poleras-manga-corta"),
      cat("Manga larga", "poleras-manga-larga"),
    ]),
    cat("Camisas", "camisas"),
    cat("Pantalones", "pantalones-hombre"),
  ]),
  cat("Accesorios", "accesorios"),
];
