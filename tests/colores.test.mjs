import assert from "node:assert/strict";
import { test } from "node:test";
import { completar } from "@/lib/resumen";
import { resumenColores } from "@/lib/colores";

const colores = (n, sinMuestra = -1) =>
  Array.from({ length: n }, (_, i) => ({
    id: i,
    valor: `C${i}`,
    colorHex: i === sinMuestra ? null : "#080808",
  }));

test("con un color o ninguno no se muestra nada", () => {
  assert.equal(resumenColores([]), null);
  assert.equal(resumenColores(colores(1)), null);
});

test("muestra hasta cinco y dice cuántos faltan", () => {
  assert.equal(resumenColores(colores(5)).texto, "");
  const siete = resumenColores(colores(7));
  assert.equal(siete.muestras.length, 5);
  assert.equal(siete.texto, "+2");
  assert.equal(siete.descripcion, "Colores: C0, C1, C2, C3, C4, C5, C6");
});

test("si a un color le falta la muestra, dice la cantidad", () => {
  const resumen = resumenColores(colores(3, 1));
  assert.deepEqual(resumen.muestras, []);
  assert.equal(resumen.texto, "3 colores");
});

test("un backend anterior, sin colores ni tallas, no rompe la tienda", () => {
  const prenda = completar({ id: 1 });
  assert.deepEqual([prenda.colores, prenda.tallas], [[], []]);
});
