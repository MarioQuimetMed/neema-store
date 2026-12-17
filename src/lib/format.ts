const moneda = new Intl.NumberFormat("es-BO", {
  style: "currency",
  currency: "BOB",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** "Bs 1.250,50" (DESIGN.md §Voice: siempre 2 decimales). */
export function formatPrecio(valor: number): string {
  return moneda.format(valor);
}

/** "Bs 149,00" o "Desde Bs 149,00" si el producto tiene un rango de precios. */
export function formatRango(desde: number, hasta: number): string {
  return desde === hasta ? formatPrecio(desde) : `Desde ${formatPrecio(desde)}`;
}

/** "1 prenda", "32 prendas". */
export function contarPrendas(n: number): string {
  return `${n} ${n === 1 ? "prenda" : "prendas"}`;
}
