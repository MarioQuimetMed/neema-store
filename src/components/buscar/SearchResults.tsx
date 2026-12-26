import { useEffect, useRef, useState } from "react";
import LiveGrid from "@/components/catalogo/LiveGrid";
import { useProductosEnVivo } from "@/components/catalogo/useProductosEnVivo";
import { MAX_BUSQUEDA } from "@/lib/buscar";
import { contarPrendas } from "@/lib/format";
import { rutas } from "@/lib/rutas";
import type { CategoriaResumen } from "@/types/catalogo";

const DEBOUNCE_MS = 300;

interface Props {
  /** Categorías raíz, como sugerencia sin término o sin resultados. */
  categorias: CategoriaResumen[];
}

/** Búsqueda en vivo con el término en la URL (docs/PAGES.md §5.5). */
export default function SearchResults({ categorias }: Props) {
  const [texto, setTexto] = useState("");
  /** Término que se busca; `null` hasta leer la URL. */
  const [termino, setTermino] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const q = (new URLSearchParams(window.location.search).get("q") ?? "")
      .trim()
      .slice(0, MAX_BUSQUEDA);
    setTexto(q);
    setTermino(q);
    if (!q) input.current?.focus();
  }, []);

  useEffect(() => {
    if (termino === null || texto.trim() === termino) return;
    const t = window.setTimeout(() => setTermino(texto.trim()), DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [texto, termino]);

  useEffect(() => {
    if (termino === null) return;

    // Se conserva history.state: lo usa el ClientRouter de Astro.
    const url = new URL(window.location.href);
    if (termino) url.searchParams.set("q", termino);
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  }, [termino]);

  const enVivo = useProductosEnVivo(termino ? { search: termino } : null);
  const { estado, lento, total } = enVivo;

  const mensaje = !termino
    ? ""
    : estado === "cargando"
      ? lento
        ? "La búsqueda está tardando más de lo normal. Seguimos intentando…"
        : "Buscando…"
      : estado === "ok" && total > 0
        ? `${contarPrendas(total)} para «${termino}»`
        : "";

  return (
    <>
      <form
        role="search"
        action={rutas.buscar}
        onSubmit={(e) => {
          e.preventDefault();
          setTermino(texto.trim());
        }}
        className="mt-8 flex max-w-2xl gap-3"
      >
        <label htmlFor="buscar-q" className="sr-only">
          Buscar por prenda, marca o color
        </label>
        <input
          ref={input}
          id="buscar-q"
          name="q"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={MAX_BUSQUEDA}
          autoComplete="off"
          enterKeyHint="search"
          placeholder="Prenda, marca o color"
          className="input-search"
        />
        <button type="submit" className="btn-primary shrink-0">
          Buscar
        </button>
      </form>

      <p
        role="status"
        className="mt-6 min-h-5 text-sm text-muted-foreground tabular-nums"
      >
        {mensaje}
      </p>

      <div className="mt-6 min-h-[40dvh]">
        {termino === "" && (
          <Sugerencias titulo="Explora por categoría" categorias={categorias} />
        )}

        {termino && estado === "ok" && total === 0 && (
          <>
            <div role="alert" className="mb-10">
              <p className="text-heading font-semibold wrap-anywhere">
                No encontramos «{termino}»
              </p>
              <p className="mt-3 text-muted-foreground">
                Prueba con otra palabra o mira nuestras categorías.
              </p>
            </div>
            <Sugerencias titulo="Categorías" categorias={categorias} />
          </>
        )}

        {termino && (
          <LiveGrid
            enVivo={enVivo}
            titulo="Resultados"
            tituloError="No pudimos hacer la búsqueda"
          />
        )}
      </div>
    </>
  );
}

function Sugerencias({
  titulo,
  categorias,
}: {
  titulo: string;
  categorias: CategoriaResumen[];
}) {
  const enlaces = [
    { nombre: "Novedades", href: rutas.novedades },
    ...categorias.map((c) => ({
      nombre: c.nombre,
      href: rutas.categoria(c.slug),
    })),
  ];
  return (
    <nav aria-labelledby="sugerencias-titulo">
      <h2 id="sugerencias-titulo" className="text-sm font-medium">
        {titulo}
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {enlaces.map((enlace) => (
          <li key={enlace.href}>
            <a href={enlace.href} className="link-chip">
              {enlace.nombre}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
