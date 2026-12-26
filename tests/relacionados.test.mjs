import assert from "node:assert/strict";
import { test } from "node:test";
import { relacionadosDe } from "@/lib/categorias";

const cat = (slug, hijos = []) => ({ slug, nombre: slug, hijos });
const arbol = [
  cat("mujer", [cat("blusas"), cat("pantalones", [cat("jeans")])]),
  cat("hombre", [cat("poleras")]),
  cat("accesorios"),
];
const prenda = (slug, categoria, disponible = true) => ({
  slug,
  disponible,
  categoria: { slug: categoria, nombre: categoria },
});
const slugs = (producto, todos) =>
  relacionadosDe(producto, todos, arbol, 4).map((p) => p.slug);

test("no mezcla secciones y prefiere la categoría más cercana", () => {
  const blusa = prenda("blusa", "blusas");
  const todos = [
    prenda("polera", "poleras"),
    prenda("jean", "jeans"),
    blusa,
    prenda("blusa-2", "blusas"),
    prenda("cinturon", "accesorios"),
  ];
  assert.deepEqual(slugs(blusa, todos), ["blusa-2", "jean"]);
});

test("lo agotado va al final", () => {
  const blusa = prenda("blusa", "blusas");
  const todos = [prenda("blusa-2", "blusas", false), prenda("jean", "jeans")];
  assert.deepEqual(slugs(blusa, todos), ["jean", "blusa-2"]);
});

test("si la sección no tiene otras prendas, usa las más nuevas", () => {
  const cinturon = prenda("cinturon", "accesorios");
  const todos = [
    prenda("polera", "poleras"),
    cinturon,
    prenda("jean", "jeans"),
  ];
  assert.deepEqual(slugs(cinturon, todos), ["polera", "jean"]);
});
