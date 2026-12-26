import type { Resultado } from "@/lib/buscar";
import { formatRango } from "@/lib/format";
import { rutas } from "@/lib/rutas";
import ColorDots from "./ColorDots";
import type { ProductosEnVivo } from "./useProductosEnVivo";

const GRILLA =
  "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12";

interface Props {
  enVivo: ProductosEnVivo;
  /** Nombre de la lista para lectores de pantalla. */
  titulo: string;
  tituloError: string;
  /** Enlace a la ficha, si no es el de siempre. */
  hrefDe?: (producto: Resultado) => string;
}

/** Grilla de `useProductosEnVivo`: carga, error, prendas y "Ver más prendas". */
export default function LiveGrid({
  enVivo,
  titulo,
  tituloError,
  hrefDe = (producto) => rutas.producto(producto.slug),
}: Props) {
  const { estado, productos, hayMas, mas, lista, verMas, reintentar } = enVivo;

  if (estado === "cargando") {
    return (
      <div aria-hidden="true" className={GRILLA}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-product bg-muted" />
            <div className="mt-3 h-4 w-3/4 bg-muted" />
            <div className="mt-2 h-4 w-1/3 bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  if (estado === "error") {
    return (
      <div role="alert">
        <p className="text-heading font-semibold">{tituloError}</p>
        <p className="mt-3 text-muted-foreground">
          Revisa tu conexión e inténtalo de nuevo.
        </p>
        <button type="button" onClick={reintentar} className="btn-primary mt-8">
          Reintentar
        </button>
      </div>
    );
  }

  if (productos.length === 0) return null;

  return (
    <section aria-label={titulo}>
      <h2 className="sr-only">{titulo}</h2>
      <ul ref={lista} className={GRILLA}>
        {productos.map((producto, i) => (
          <li key={producto.id}>
            <Tarjeta
              producto={producto}
              href={hrefDe(producto)}
              eager={i < 4}
            />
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
  );
}

/** Versión React de `ProductCard.astro`: si cambia una, cambia la otra. */
function Tarjeta({
  producto,
  href,
  eager,
}: {
  producto: Resultado;
  href: string;
  eager: boolean;
}) {
  return (
    <a href={href} className="group block">
      <div className="relative aspect-product overflow-hidden bg-muted">
        {producto.imagenUrl && (
          <img
            src={producto.foto?.src ?? producto.imagenUrl}
            srcSet={producto.foto?.srcset}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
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
        <ColorDots colores={producto.colores} />
      </div>
    </a>
  );
}
