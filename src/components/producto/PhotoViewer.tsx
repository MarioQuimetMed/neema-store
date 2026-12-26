import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ImagenFicha } from "@/types/catalogo";

interface Props {
  imagenes: ImagenFicha[];
  /** Foto con la que se abre. */
  inicial: number;
  altDe: (indice: number) => string;
  /** Recibe la foto que se estaba viendo. */
  onClose: (indice: number) => void;
}

const BOTON =
  "inline-flex size-11 items-center justify-center rounded-full bg-surface/90 transition-colors hover:bg-muted";

/**
 * Foto a pantalla completa (DESIGN.md §ProductGallery). Se desliza entre fotos
 * y, al pulsar una, se acerca al doble en ese punto. Se monta solo al abrirse,
 * para no descargar las fotos grandes antes de tiempo.
 */
export default function PhotoViewer({
  imagenes,
  inicial,
  altDe,
  onClose,
}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(inicial);
  const [cerca, setCerca] = useState(false);
  /** Punto de la foto (0 a 1) que queda en el centro al acercarla. */
  const punto = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    dialog.current?.showModal();
    const el = lista.current;
    el?.scrollTo({ left: inicial * el.clientWidth, behavior: "instant" });
    // Solo al abrir.
  }, []);

  // Ya con la foto al doble, y antes de pintar: sin salto visible.
  // El botón lleva `transition-none`: con "reducir movimiento", global.css da a
  // todo una transición mínima y aquí aún mediría el tamaño anterior.
  useLayoutEffect(() => {
    const marco = lista.current?.children[actual];
    if (!cerca || !marco) return;
    marco.scrollTo({
      left: punto.current.x * marco.scrollWidth - marco.clientWidth / 2,
      top: punto.current.y * marco.scrollHeight - marco.clientHeight / 2,
      behavior: "instant",
    });
  }, [cerca, actual]);

  const irA = (indice: number) => {
    const el = lista.current;
    if (!el || indice < 0 || indice >= imagenes.length) return;
    setCerca(false);
    el.scrollTo({ left: indice * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = lista.current;
    if (!el) return;
    const indice = Math.round(el.scrollLeft / el.clientWidth);
    if (indice === actual) return;
    setActual(indice);
    setCerca(false);
  };

  /** Acerca dejando en el centro el punto pulsado (el centro, con teclado). */
  const alternar = (event: React.MouseEvent<HTMLButtonElement>) => {
    const caja = event.currentTarget.getBoundingClientRect();
    punto.current =
      event.detail === 0
        ? { x: 0.5, y: 0.5 }
        : {
            x: (event.clientX - caja.left) / caja.width,
            y: (event.clientY - caja.top) / caja.height,
          };
    setCerca(!cerca);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Foto ampliada"
      onClose={() => onClose(actual)}
      onKeyDown={(event) => {
        // Con la foto cerca, las flechas la recorren.
        if (cerca) return;
        if (event.key === "ArrowLeft") irA(actual - 1);
        else if (event.key === "ArrowRight") irA(actual + 1);
        else return;
        event.preventDefault();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-background p-0 text-foreground"
    >
      <ul
        ref={lista}
        onScroll={onScroll}
        className={`flex h-full snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          cerca ? "overflow-hidden" : "overflow-x-auto"
        }`}
      >
        {imagenes.map((imagen, i) => {
          const ampliada = cerca && i === actual;
          return (
            <li
              key={imagen.url}
              inert={i !== actual}
              className={`h-full w-full shrink-0 snap-center [scrollbar-width:none] overscroll-contain [&::-webkit-scrollbar]:hidden ${
                ampliada ? "overflow-auto" : "overflow-hidden"
              }`}
            >
              <button
                type="button"
                onClick={alternar}
                aria-label={
                  ampliada
                    ? `Alejar la foto ${i + 1}`
                    : `Acercar la foto ${i + 1}`
                }
                className={`block outline-offset-[-4px] transition-none ${
                  ampliada
                    ? "size-[200%] cursor-zoom-out"
                    : "size-full cursor-zoom-in"
                }`}
              >
                <img
                  src={imagen.foto?.src ?? imagen.url}
                  srcSet={imagen.foto?.srcset}
                  sizes={ampliada ? "200vw" : "100vw"}
                  alt={altDe(i)}
                  loading={Math.abs(i - inicial) <= 1 ? "eager" : "lazy"}
                  decoding="async"
                  className="size-full object-contain"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => dialog.current?.close()}
        className={`absolute top-3 right-3 ${BOTON}`}
      >
        <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
        <span className="sr-only">Cerrar foto ampliada</span>
      </button>

      {imagenes.length > 1 && (
        <div className="absolute inset-x-0 bottom-4 mx-auto flex w-fit items-center gap-2">
          <button
            type="button"
            onClick={() => irA(actual - 1)}
            aria-disabled={actual === 0}
            className={`${BOTON} aria-disabled:opacity-40`}
          >
            <ChevronLeft
              className="size-5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="sr-only">Foto anterior</span>
          </button>
          <p
            role="status"
            className="bg-surface/90 px-2 py-1 text-xs tabular-nums"
          >
            <span className="sr-only">Foto </span>
            {actual + 1} / {imagenes.length}
          </p>
          <button
            type="button"
            onClick={() => irA(actual + 1)}
            aria-disabled={actual === imagenes.length - 1}
            className={`${BOTON} aria-disabled:opacity-40`}
          >
            <ChevronRight
              className="size-5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="sr-only">Foto siguiente</span>
          </button>
        </div>
      )}
    </dialog>
  );
}
