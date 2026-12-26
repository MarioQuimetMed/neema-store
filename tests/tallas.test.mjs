import assert from "node:assert/strict";
import { test } from "node:test";
import {
  aplicarTallasAUrl,
  tallaParaFicha,
  tallasDeListado,
  tallasDesdeUrl,
} from "@/lib/tallas";
import { conColorDisponible } from "@/lib/variantes";
import { filtrarEjemplos } from "@/mocks/buscar";
import { mockFichas, mockProductos } from "@/mocks/productos";

const talla = (id, valor, grupo, orden) => ({ id, valor, grupo, orden });
const S = talla(1, "S", "ALFA", 0);
const M = talla(2, "M", "ALFA", 1);
const EU38 = talla(3, "38", "EU", 0);
const MUS = talla(4, "M", "US", 0);
const listado = (...tallas) => tallasDeListado([{ tallas }]);

test("junta las tallas de las prendas por grupo, en orden y sin repetir", () => {
  const grupos = tallasDeListado([
    { tallas: [EU38] },
    { tallas: [M] },
    { tallas: [S, M] },
  ]);
  assert.deepEqual(
    grupos.map((g) => [g.titulo, g.tallas.map((t) => t.valor)]),
    [
      ["Talla", ["S", "M"]],
      ["Talla (EU)", ["38"]],
    ],
  );
});

test("la URL va y vuelve, conserva lo demás e ignora tallas ajenas", () => {
  const grupos = listado(S, M, EU38);
  const url = aplicarTallasAUrl(
    [grupos[0].tallas[1], grupos[1].tallas[0]],
    new URL("https://neema.test/novedades?utm=x&talla=s"),
  );
  assert.equal(url.search, "?utm=x&talla=m,38");
  assert.deepEqual(tallasDesdeUrl(grupos, url.searchParams), [2, 3]);
  assert.deepEqual(
    tallasDesdeUrl(grupos, new URLSearchParams("talla=xxl,")),
    [],
  );
  assert.equal(aplicarTallasAUrl([], url).search, "?utm=x");
});

test("la misma talla en dos sistemas no se confunde en la URL", () => {
  const claves = listado(M, MUS).flatMap((g) => g.tallas.map((t) => t.clave));
  assert.deepEqual(claves, ["alfa-m", "us-m"]);
});

test("la ficha se abre en la talla solo si no hay duda", () => {
  assert.equal(tallaParaFicha({ tallas: [S, M] }, [2, 3]), "m");
  assert.equal(tallaParaFicha({ tallas: [S, M] }, [1, 2]), undefined);
});

test("el filtro solo trae prendas con stock en esa talla", () => {
  const { id } = mockProductos
    .flatMap((p) => p.tallas)
    .find((t) => t.valor === "M");
  const prendas = filtrarEjemplos({ categoria: "mujer", tallas: [id] });
  assert.ok(prendas.length > 0);
  for (const prenda of prendas) {
    const ficha = mockFichas.find((f) => f.id === prenda.id);
    assert.ok(
      ficha.variantes.some((v) => v.disponible && v.valoresIds.includes(id)),
    );
  }
});

test("si el color sugerido no tiene la talla, se pasa a uno que sí", () => {
  const producto = {
    opciones: [
      { codigo: "COLOR", valores: [{ id: 10 }, { id: 11 }] },
      { codigo: "TALLA", valores: [{ id: 1 }, { id: 2 }] },
    ],
  };
  const variante = (color, t, disponible) => ({
    valoresIds: [color, t],
    disponible,
  });
  const variantes = [
    variante(10, 1, true),
    variante(10, 2, false),
    variante(11, 2, true),
  ];
  assert.deepEqual(conColorDisponible(producto, variantes, [10, 2]), [11, 2]);
  assert.deepEqual(conColorDisponible(producto, variantes, [10, 1]), [10, 1]);
  assert.deepEqual(
    conColorDisponible(producto, [variante(10, 2, false)], [10, 2]),
    [10, 2],
  );
});
