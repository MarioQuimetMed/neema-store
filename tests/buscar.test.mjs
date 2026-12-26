import assert from "node:assert/strict";
import { test } from "node:test";
import { buscarEnEjemplos } from "@/mocks/buscar";

const nombres = (termino) => buscarEnEjemplos(termino).map((p) => p.nombre);

for (const termino of [
  "poleras",
  "pantalon",
  "PANTALÓN",
  "jeans",
  "polera negra",
  "pantalones de hombre",
]) {
  test(`«${termino}» encuentra prendas`, () => {
    assert.ok(nombres(termino).length > 0);
  });
}

test("con y sin tilde da lo mismo", () => {
  assert.deepEqual(nombres("pantalon"), nombres("pantalón"));
});

test("pide todas las palabras", () => {
  assert.deepEqual(nombres("polera lentejuelas"), []);
  assert.deepEqual(nombres("%%"), []);
});
