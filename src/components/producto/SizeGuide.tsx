import { X } from "lucide-react";
import { useRef } from "react";

/** "Guía de tallas": texto o URL de imagen (`producto.guiaTallas`). */
export default function SizeGuide({
  guia,
  producto,
  consulta,
}: {
  guia: string;
  producto: string;
  /** Enlace a WhatsApp para preguntar por la talla, si hay número. */
  consulta: string | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const esImagen = /^https?:\/\//.test(guia.trim());

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        className="-my-3 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
      >
        Guía de tallas
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="guia-titulo"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-xl bg-surface p-0 text-foreground shadow-lg backdrop:bg-black/40"
      >
        <div className="flex items-center justify-between border-b border-hairline py-2 pr-2 pl-6">
          <h2 id="guia-titulo" className="font-medium">
            Guía de tallas
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Cerrar</span>
          </button>
        </div>
        <div className="max-h-[70dvh] overflow-y-auto p-6">
          {esImagen ? (
            <img
              src={guia}
              alt={`Guía de tallas de ${producto}`}
              className="w-full"
            />
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-line tabular-nums">
              {guia}
            </p>
          )}
          {consulta && (
            <p className="mt-6 border-t border-hairline pt-3 text-sm">
              ¿Dudas con tu talla?{" "}
              <a
                href={consulta}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
              >
                Escríbenos por WhatsApp
              </a>
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
