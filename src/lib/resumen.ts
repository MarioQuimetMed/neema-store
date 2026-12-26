import type { ProductoResumen } from "@/types/catalogo";

/** Un backend anterior no envía `tallas` ni `colores`: se sigue sin ellos. */
export const completar = <T extends ProductoResumen>(producto: T): T => ({
  ...producto,
  tallas: producto.tallas ?? [],
  colores: producto.colores ?? [],
});
