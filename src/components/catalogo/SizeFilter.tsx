import { useEffect, useRef, useState, type ReactNode } from "react";
import { contarPrendas } from "@/lib/format";
import { rutas } from "@/lib/rutas";
import {
  aplicarTallasAUrl,
  tallaParaFicha,
  tallasDesdeUrl,
  type GrupoTallas,
} from "@/lib/tallas";
import LiveGrid from "./LiveGrid";
import { useProductosEnVivo } from "./useProductosEnVivo";

interface Props {
  /** Tallas de todo el listado, no solo de esta página. */
  grupos: GrupoTallas[];
  /** Slug de la categoría; sin él, todo el catálogo (Novedades). */
  categoria?: string;
  /** Listado estático (HTML de Astro): se ve mientras no hay filtro. */
  children?: ReactNode;
}

/**
 * Filtro por talla de los listados (DESIGN.md §SizeFilter). Pregunta a la API
 * qué prendas tienen stock ahora: el build no lo sabe, porque la tienda no se
 * publica al cambiar el stock. La selección va en la URL (`?talla=m,38`).
 */
export default function SizeFilter({ grupos, categoria, children }: Props) {
  const [elegidas, setElegidas] = useState<number[]>([]);
  const [leida, setLeida] = useState(false);
  const opciones = useRef<HTMLDivElement>(null);
  const tallas = grupos
    .flatMap((grupo) => grupo.tallas)
    .filter(({ id }) => elegidas.includes(id));
  const activo = tallas.length > 0;

  useEffect(() => {
    setElegidas(
      tallasDesdeUrl(grupos, new URLSearchParams(window.location.search)),
    );
    setLeida(true);
    // Solo al montar: el HTML estático no conoce la query.
  }, []);

  useEffect(() => {
    if (!leida) return;
    const url = aplicarTallasAUrl(tallas, new URL(window.location.href));
    if (url.href !== window.location.href) {
      // Se conserva history.state: lo usa el ClientRouter de Astro.
      window.history.replaceState(window.history.state, "", url);
    }
  }, [leida, elegidas]);

  const enVivo = useProductosEnVivo(
    activo ? { categoria, tallas: tallas.map(({ id }) => id) } : null,
  );
  const { estado, lento, total } = enVivo;

  const enTalla = `en talla ${tallas.map(({ valor }) => valor).join(" o ")}`;
  const mensaje = !activo
    ? ""
    : estado === "cargando"
      ? lento
        ? "Está tardando más de lo normal. Seguimos intentando…"
        : "Buscando tu talla…"
      : estado === "ok" && total > 0
        ? `${contarPrendas(total)} ${enTalla}`
        : "";

  const alternar = (id: number) =>
    setElegidas((actuales) =>
      actuales.includes(id)
        ? actuales.filter((otra) => otra !== id)
        : [...actuales, id],
    );

  return (
    <>
      <div
        ref={opciones}
        className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-x-10"
      >
        {grupos.map(({ titulo, tallas: suyas }) => (
          <fieldset key={titulo} className="min-w-0">
            <legend className="text-sm font-medium">{titulo}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {suyas.map(({ id, valor }) => (
                <label key={id} className="relative cursor-pointer">
                  <input
                    type="checkbox"
                    checked={elegidas.includes(id)}
                    onChange={() => alternar(id)}
                    className="peer sr-only"
                  />
                  <span className="inline-flex h-11 min-w-14 items-center justify-center rounded-full border border-input bg-surface px-4 text-sm tabular-nums transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring hover:border-foreground">
                    {valor}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className={activo ? "mt-4 flex min-h-11 items-center" : undefined}>
        <p
          role="status"
          className="text-sm text-muted-foreground tabular-nums not-empty:mr-4"
        >
          {mensaje}
        </p>
        {activo && (
          <button
            type="button"
            onClick={() => {
              setElegidas([]);
              // El botón desaparece: el foco vuelve a las tallas.
              opciones.current?.querySelector("input")?.focus();
            }}
            className="inline-flex h-11 shrink-0 items-center text-sm font-medium underline underline-offset-4"
          >
            Quitar filtro
          </button>
        )}
      </div>

      {activo && (
        <div className="mt-6 min-h-[40dvh]">
          {estado === "ok" && total === 0 ? (
            <div role="alert">
              <p className="text-heading font-semibold">
                No quedan prendas {enTalla}
              </p>
              <p className="mt-3 text-muted-foreground">
                Prueba con otra talla o quita el filtro para ver todo.
              </p>
            </div>
          ) : (
            <LiveGrid
              enVivo={enVivo}
              titulo={`Prendas ${enTalla}`}
              tituloError="No pudimos buscar tu talla"
              hrefDe={(producto) => {
                const talla = tallaParaFicha(producto, elegidas);
                const ficha = rutas.producto(producto.slug);
                return talla ? `${ficha}?talla=${talla}` : ficha;
              }}
            />
          )}
        </div>
      )}

      <div hidden={activo} className="mt-10 lg:mt-12">
        {children}
      </div>
    </>
  );
}
