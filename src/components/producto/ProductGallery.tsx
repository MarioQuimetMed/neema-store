import { Expand } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ImagenFicha } from "@/types/catalogo";
import PhotoViewer from "./PhotoViewer";

interface Props {
  imagenes: ImagenFicha[];
  /** Cambia al elegir otro color: la galería vuelve a la primera imagen. */
  colorKey: number | null;
  altBase: string;
}

/**
 * Galería de la ficha (DESIGN.md §ProductGallery): carrusel deslizable con
 * indicador en móvil; en escritorio, la primera imagen grande y el resto en dos
 * columnas. Radio 0 y proporción 4:5. Al pulsar una foto se abre completa.
 */
export default function ProductGallery({ imagenes, colorKey, altBase }: Props) {
  const lista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);
  /** Foto abierta a pantalla completa. */
  const [abierta, setAbierta] = useState<number | null>(null);
  /** Última foto vista en grande. */
  const vista = useRef<number | null>(null);

  useEffect(() => {
    lista.current?.scrollTo({ left: 0 });
    setActual(0);
  }, [colorKey]);

  // Al cerrar la foto ampliada se sigue en la que se estaba viendo. Va en un
  // efecto: antes de quitar el diálogo, el carrusel volvería a su foto anterior.
  useEffect(() => {
    const el = lista.current;
    if (abierta !== null || vista.current === null || !el) return;
    const indice = vista.current;
    vista.current = null;
    el.children[indice]
      ?.querySelector("button")
      ?.focus({ preventScroll: true });
    el.scrollTo({ left: indice * el.clientWidth, behavior: "instant" });
    setActual(indice);
  }, [abierta]);

  const onScroll = () => {
    const el = lista.current;
    if (el) setActual(Math.round(el.scrollLeft / el.clientWidth));
  };

  const altDe = (i: number) =>
    imagenes[i]!.textoAlternativo ?? `${altBase}, imagen ${i + 1}`;

  if (imagenes.length === 0) {
    return (
      <div
        className="aspect-product bg-muted"
        role="img"
        aria-label="Sin imágenes"
      />
    );
  }

  return (
    <>
      <div className="relative">
        <ul
          ref={lista}
          onScroll={onScroll}
          aria-label="Imágenes del producto"
          className="flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {imagenes.map((imagen, i) => (
            <li
              key={imagen.url}
              className="w-full shrink-0 snap-center lg:w-auto lg:first:col-span-2"
            >
              <button
                type="button"
                onClick={() => setAbierta(i)}
                aria-haspopup="dialog"
                className="relative block w-full cursor-zoom-in outline-offset-[-4px]"
              >
                <img
                  src={imagen.foto?.src ?? imagen.url}
                  srcSet={imagen.foto?.srcset}
                  alt={altDe(i)}
                  width={800}
                  height={1000}
                  sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  decoding="async"
                  className="aspect-product w-full bg-muted object-cover"
                />
                <span className="sr-only">, ampliar</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-3 bg-surface/90 p-1.5"
                >
                  <Expand className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        {imagenes.length > 1 && (
          <p
            aria-hidden="true"
            className="absolute right-3 bottom-3 bg-surface/90 px-2 py-1 text-xs tabular-nums lg:hidden"
          >
            {actual + 1} / {imagenes.length}
          </p>
        )}
      </div>
      {abierta !== null && (
        <PhotoViewer
          imagenes={imagenes}
          inicial={abierta}
          altDe={altDe}
          onClose={(indice) => {
            vista.current = indice;
            setAbierta(null);
          }}
        />
      )}
    </>
  );
}
