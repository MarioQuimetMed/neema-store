// Resuelve "@/…" como lo hace Vite, para probar src/ con `node --test`.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

const src = new URL("../src/", import.meta.url);

registerHooks({
  resolve(especificador, contexto, siguiente) {
    if (!especificador.startsWith("@/"))
      return siguiente(especificador, contexto);
    const url = new URL(`${especificador.slice(2)}.ts`, src);
    return siguiente(existsSync(url) ? url.href : especificador, contexto);
  },
});
