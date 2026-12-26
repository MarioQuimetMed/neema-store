import assert from "node:assert/strict";
import { test } from "node:test";
import { imagenesParaColor, sonDeOtroColor } from "@/lib/variantes";

const foto = (url, opcionValorId) => ({
  url,
  opcionValorId,
  textoAlternativo: null,
});
const negro = foto("negro", 1);
const general = foto("general", null);

test("primero las fotos del color y luego las generales", () => {
  assert.deepEqual(imagenesParaColor([general, negro], 1), [negro, general]);
  assert.equal(sonDeOtroColor([negro, general], 1), false);
});

test("un color sin fotos usa las generales, sin aviso", () => {
  const visibles = imagenesParaColor([general, negro], 2);
  assert.deepEqual(visibles, [general]);
  assert.equal(sonDeOtroColor(visibles, 2), false);
});

test("sin fotos del color ni generales, muestra las de otro color y avisa", () => {
  const visibles = imagenesParaColor([negro], 2);
  assert.deepEqual(visibles, [negro]);
  assert.equal(sonDeOtroColor(visibles, 2), true);
});

test("sin ninguna foto no hay aviso", () => {
  assert.deepEqual(imagenesParaColor([], 2), []);
  assert.equal(sonDeOtroColor([], 2), false);
});

test("sin color elegido no hay aviso", () => {
  assert.equal(sonDeOtroColor(imagenesParaColor([negro], null), null), false);
});
