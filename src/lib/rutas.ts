/** Rutas del sitio (docs/PAGES.md §2). */
export const rutas = {
  inicio: "/",
  novedades: "/novedades",
  buscar: "/buscar",
  bolsa: "/bolsa",
  nosotros: "/nosotros",
  contacto: "/contacto",
  categoria: (slug: string) => `/categoria/${slug}`,
  producto: (slug: string) => `/producto/${slug}`,
} as const;
