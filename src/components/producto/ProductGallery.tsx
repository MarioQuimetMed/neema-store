import { useEffect, useRef, useState } from "react";
import type { ImagenPublica } from "@/types/catalogo";

interface Props {
  imagenes: ImagenPublica[];
  /** Cambia al elegir otro color: la galería vuelve a la primera imagen. */
  colorKey: number | null;
  altBase: string;
}

/**
 * Galería de la ficha (DESIGN.md §ProductGallery): carrusel deslizable con
 * indicador en móvil; en escritorio, la primera imagen grande y el resto en dos
 * columnas. Radio 0 y proporción 4:5.
 */
export default function ProductGallery({ imagenes, colorKey, altBase }: Props) {
  const lista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    lista.current?.scrollTo({ left: 0 });
    setActual(0);
  }, [colorKey]);

  const onScroll = () => {
    const el = lista.current;
    if (el) setActual(Math.round(el.scrollLeft / el.clientWidth));
  };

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
            <img
              src={imagen.url}
              alt={imagen.textoAlternativo ?? `${altBase}, imagen ${i + 1}`}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 58vw, 100vw"
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : undefined}
              decoding="async"
              className="aspect-product w-full bg-muted object-cover"
            />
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
  );
}
