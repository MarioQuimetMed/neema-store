import type { ReactNode } from "react";
import type { EstadoValor } from "@/lib/variantes";
import type { OpcionPublica } from "@/types/catalogo";

interface Props {
  opcion: OpcionPublica;
  seleccionado: number | null;
  estadoDe: (valorId: number) => EstadoValor;
  onSelect: (valorId: number) => void;
  /** Mensaje "Elige una talla" cuando falta esta opción. */
  error?: string | null;
  /** A la derecha del título (p. ej. "Guía de tallas"). */
  accesorio?: ReactNode;
}

const estadoTexto = (estado: EstadoValor, femenino: boolean) =>
  estado === "agotado"
    ? femenino
      ? "agotada"
      : "agotado"
    : estado === "inexistente"
      ? "no disponible en esta combinación"
      : "";

/**
 * Grupo de radios nativos (flechas, foco y anuncio los da el navegador).
 * COLOR con muestras circulares; el resto con chips pill (DESIGN.md
 * §VariantPicker). Lo agotado se ve tachado pero se puede elegir, para ofrecer
 * la consulta por WhatsApp.
 */
export default function OptionPicker({
  opcion,
  seleccionado,
  estadoDe,
  onSelect,
  error,
  accesorio,
}: Props) {
  const esColor =
    opcion.codigo === "COLOR" && opcion.valores.every((v) => v.colorHex);
  // El grupo solo aporta si no es obvio: "Talla (EU)" sí, "Talla (ALFA)" no.
  const titulo = ["GENERAL", "ALFA"].includes(opcion.grupo)
    ? opcion.nombre
    : `${opcion.nombre} (${opcion.grupo})`;
  const elegido = opcion.valores.find((v) => v.id === seleccionado);
  const labelId = `opcion-${opcion.id}-label`;
  const errorId = `opcion-${opcion.id}-error`;
  const name = `opcion-${opcion.id}`;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <p id={labelId} className="text-sm">
          <span className="font-medium">{titulo}</span>
          {elegido && (
            <span className="text-muted-foreground">: {elegido.valor}</span>
          )}
        </p>
        {accesorio}
      </div>

      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        className={
          esColor ? "mt-3 flex flex-wrap gap-1" : "mt-3 flex flex-wrap gap-2"
        }
      >
        {opcion.valores.map((valor) => {
          const estado = estadoDe(valor.id);
          const sinStock = estado !== "disponible";
          const activo = seleccionado === valor.id;
          const nota = estadoTexto(estado, opcion.codigo === "TALLA");
          return (
            <label key={valor.id} className="relative cursor-pointer">
              <input
                type="radio"
                name={name}
                value={valor.id}
                checked={activo}
                onChange={() => onSelect(valor.id)}
                className="peer sr-only"
              />
              {esColor ? (
                <span
                  className="flex size-11 items-center justify-center rounded-full ring-foreground transition-shadow peer-checked:ring-1 peer-checked:ring-inset peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring"
                  title={valor.valor}
                >
                  <span
                    className="relative size-8 overflow-hidden rounded-full ring-1 ring-black/20 ring-inset"
                    style={{ backgroundColor: valor.colorHex! }}
                  >
                    {sinStock && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-1/2 h-px w-10 -translate-1/2 -rotate-45 bg-foreground/80"
                      />
                    )}
                  </span>
                </span>
              ) : (
                <span
                  className={`inline-flex h-11 min-w-14 items-center justify-center rounded-full border px-4 text-sm tabular-nums transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring ${
                    activo
                      ? "border-primary bg-primary text-primary-foreground"
                      : sinStock
                        ? "border-hairline text-muted-foreground"
                        : "border-input bg-surface hover:border-foreground"
                  } ${sinStock ? "line-through decoration-1" : ""}`}
                >
                  {valor.valor}
                </span>
              )}
              <span className="sr-only">
                {esColor ? valor.valor : ""}
                {nota ? `, ${nota}` : ""}
              </span>
            </label>
          );
        })}
      </div>

      {error && (
        <p id={errorId} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
