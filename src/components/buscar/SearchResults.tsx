import { useEffect, useRef, useState } from "react";
import { buscarProductos, MAX_BUSQUEDA } from "@/lib/buscar";
import { contarPrendas, formatRango } from "@/lib/format";
import { rutas } from "@/lib/rutas";
import type { CategoriaResumen, ProductoResumen } from "@/types/catalogo";

const DEBOUNCE_MS = 300;
/** La API puede estar dormida: pasado este tiempo se avisa que tarda. */
const LENTO_MS = 6000;

const GRILLA =
  "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12";

type Estado = "cargando" | "ok" | "error";

interface Props {
  /** Categorías raíz, como sugerencia sin término o sin resultados. */
  categorias: CategoriaResumen[];
}

/** Búsqueda en vivo con el término en la URL (docs/PAGES.md §5.5). */
export default function SearchResults({ categorias }: Props) {
  const [texto, setTexto] = useState("");
  /** Término que se busca; `null` hasta leer la URL. */
  const [termino, setTermino] = useState<string | null>(null);
  const [intento, setIntento] = useState(0);
  const [estado, setEstado] = useState<Estado>("cargando");
  const [lento, setLento] = useState(false);
  const [productos, setProductos] = useState<ProductoResumen[]>([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [hayMas, setHayMas] = useState(false);
  const [mas, setMas] = useState<"idle" | "cargando" | "error">("idle");
  const input = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  /** Petición vigente: un término nuevo cancela también "Ver más". */
  const peticion = useRef<AbortController | null>(null);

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

    setProductos([]);
    setMas("idle");
    if (!termino) return;

    const control = new AbortController();
    peticion.current = control;
    setEstado("cargando");
    setLento(false);
    const aviso = window.setTimeout(() => setLento(true), LENTO_MS);
    buscarProductos(termino, 1, control.signal)
      .then(({ data, meta }) => {
        if (control.signal.aborted) return;
        setProductos(data);
        setTotal(meta.itemCount);
        setPagina(1);
        setHayMas(meta.hasNextPage);
        setEstado("ok");
      })
      .catch(() => {
        if (!control.signal.aborted) setEstado("error");
      })
      .finally(() => window.clearTimeout(aviso));
    return () => {
      control.abort();
      window.clearTimeout(aviso);
    };
  }, [termino, intento]);

  const verMas = async () => {
    const control = peticion.current;
    if (!termino || !control || mas === "cargando") return;
    setMas("cargando");
    try {
      const { data, meta } = await buscarProductos(
        termino,
        pagina + 1,
        control.signal,
      );
      if (control.signal.aborted) return;
      const primera = productos.length;
      setProductos([...productos, ...data]);
      setPagina(pagina + 1);
      setHayMas(meta.hasNextPage);
      setMas("idle");
      // El foco pasa a la primera prenda nueva: el botón puede desaparecer.
      requestAnimationFrame(() =>
        lista.current?.children[primera]?.querySelector("a")?.focus(),
      );
    } catch {
      if (!control.signal.aborted) setMas("error");
    }
  };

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
          Buscar por nombre o marca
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
          placeholder="Nombre o marca"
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

        {termino && estado === "cargando" && (
          <div aria-hidden="true" className={GRILLA}>
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i}>
                <div className="aspect-product bg-muted" />
                <div className="mt-3 h-4 w-3/4 bg-muted" />
                <div className="mt-2 h-4 w-1/3 bg-muted" />
              </div>
            ))}
          </div>
        )}

        {termino && estado === "error" && (
          <div role="alert">
            <p className="text-heading font-semibold">
              No pudimos hacer la búsqueda
            </p>
            <p className="mt-3 text-muted-foreground">
              Revisa tu conexión e inténtalo de nuevo.
            </p>
            <button
              type="button"
              onClick={() => setIntento((n) => n + 1)}
              className="btn-primary mt-8"
            >
              Reintentar
            </button>
          </div>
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

        {termino && estado === "ok" && productos.length > 0 && (
          <section aria-labelledby="resultados-titulo">
            <h2 id="resultados-titulo" className="sr-only">
              Resultados
            </h2>
            <ul ref={lista} className={GRILLA}>
              {productos.map((producto, i) => (
                <li key={producto.id}>
                  <Tarjeta producto={producto} eager={i < 4} />
                </li>
              ))}
            </ul>
            {hayMas && (
              <div className="mt-16 text-center">
                {mas === "error" && (
                  <p role="alert" className="mb-4 text-sm text-destructive">
                    No pudimos cargar más prendas. Inténtalo de nuevo.
                  </p>
                )}
                <button
                  type="button"
                  onClick={verMas}
                  aria-disabled={mas === "cargando"}
                  className="btn-primary"
                >
                  {mas === "cargando" ? "Cargando…" : "Ver más prendas"}
                </button>
              </div>
            )}
          </section>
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

/** Versión React de `ProductCard.astro`: si cambia una, cambia la otra. */
function Tarjeta({
  producto,
  eager,
}: {
  producto: ProductoResumen;
  eager: boolean;
}) {
  return (
    <a href={rutas.producto(producto.slug)} className="group block">
      <div className="relative aspect-product overflow-hidden bg-muted">
        {producto.imagenUrl && (
          <img
            src={producto.imagenUrl}
            alt=""
            width={800}
            height={1000}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover"
          />
        )}
        {!producto.disponible && (
          <span className="absolute bottom-3 left-3 bg-surface px-2 py-1 text-label text-foreground uppercase">
            Agotado
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="line-clamp-2 text-sm underline-offset-4 group-hover:underline">
          {producto.nombre}
        </h3>
        <p className="text-sm font-medium tabular-nums">
          {formatRango(producto.precioDesde, producto.precioHasta)}
          {!producto.disponible && <span className="sr-only">, agotado</span>}
        </p>
      </div>
    </a>
  );
}
