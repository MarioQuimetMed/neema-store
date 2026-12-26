import { useStore } from "@nanostores/react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatPrecio } from "@/lib/format";
import {
  revisarBolsa,
  urlConsulta,
  urlPedido,
  type Cambio,
} from "@/lib/pedido";
import { rutas } from "@/lib/rutas";
import {
  $bag,
  $bagSubtotal,
  $lastAdded,
  clearBag,
  MAX_CANTIDAD,
  removeLine,
  setCantidad,
  type BagLine,
} from "@/stores/bag";

/** Cuánto se ofrece "Deshacer" tras quitar una prenda. */
const UNDO_MS = 6000;

type Estado = "idle" | "revisando" | "ok" | "fallo";

interface Props {
  /** La bolsa está a la vista: se revisan precio y disponibilidad en vivo. */
  activa: boolean;
  /** Al seguir un enlace interno (el drawer se cierra). */
  onNavigate?: () => void;
}

/**
 * Contenido de la bolsa (docs/PAGES.md §5.6), compartido por el drawer y
 * /bolsa. Revisa en vivo al abrirse, así el botón de WhatsApp es un enlace real
 * con el mensaje ya actualizado: un toque, sin bloqueos de ventanas emergentes.
 */
export default function BagContents({ activa, onNavigate }: Props) {
  const lines = useStore($bag);
  const subtotal = useStore($bagSubtotal);
  const lastAdded = useStore($lastAdded);
  const [montado, setMontado] = useState(false);
  const [estado, setEstado] = useState<Estado>("idle");
  const [cambios, setCambios] = useState<Map<number, Cambio>>(new Map());
  const [deshacer, setDeshacer] = useState<{
    nombre: string;
    fn: () => void;
  } | null>(null);
  const [enviado, setEnviado] = useState(false);
  const [confirmarVaciar, setConfirmarVaciar] = useState(false);
  const revisadas = useRef<string | null>(null);

  useEffect(() => setMontado(true), []);

  // Revisión en vivo al abrir y cuando cambian las prendas (no las cantidades).
  const clave = lines.map((l) => l.varianteId).join(",");
  useEffect(() => {
    if (!activa || !montado || clave === revisadas.current) return;
    revisadas.current = clave;
    let vigente = true;
    setEstado("revisando");
    revisarBolsa($bag.get()).then((revision) => {
      if (!vigente) return;
      if (!revision) {
        setEstado("fallo");
        return;
      }
      // Se conserva la cantidad que la persona pudo cambiar mientras se revisaba.
      const actuales = new Map($bag.get().map((l) => [l.varianteId, l]));
      $bag.set(
        revision.lines
          .filter((l) => actuales.has(l.varianteId))
          .map((l) => ({
            ...l,
            cantidad: actuales.get(l.varianteId)!.cantidad,
          })),
      );
      setCambios(revision.cambios);
      setEstado("ok");
    });
    return () => {
      vigente = false;
    };
  }, [activa, montado, clave]);

  useEffect(() => {
    if (!deshacer) return;
    const t = window.setTimeout(() => setDeshacer(null), UNDO_MS);
    return () => window.clearTimeout(t);
  }, [deshacer]);

  // Al cerrar el drawer se olvida la confirmación de envío.
  useEffect(() => {
    if (!activa) {
      setEnviado(false);
      setConfirmarVaciar(false);
    }
  }, [activa]);

  if (!montado) {
    return <div className="flex-1 p-6" aria-busy="true" />;
  }

  const quitar = (line: BagLine) => {
    const fn = removeLine(line.varianteId);
    setDeshacer({ nombre: line.nombre, fn });
  };

  const avisoDeshacer = deshacer && (
    <p
      role="status"
      className="flex items-center justify-between gap-4 bg-muted px-4 py-3 text-sm"
    >
      <span>Quitaste {deshacer.nombre}.</span>
      <button
        type="button"
        onClick={() => {
          deshacer.fn();
          setDeshacer(null);
        }}
        className="shrink-0 font-medium underline underline-offset-4"
      >
        Deshacer
      </button>
    </p>
  );

  if (lines.length === 0) {
    return (
      <div className="flex flex-1 flex-col">
        {avisoDeshacer && <div className="px-6 pt-4">{avisoDeshacer}</div>}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          <p className="text-heading font-semibold">Tu bolsa está vacía</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Elige tus prendas y pídelas por WhatsApp.
          </p>
          <a
            href={rutas.novedades}
            onClick={onNavigate}
            className="btn-primary mt-8"
          >
            Ver novedades
          </a>
        </div>
      </div>
    );
  }

  const pedibles = lines.filter((l) => !l.agotado);
  const nCambios = cambios.size;
  const hrefConsulta = pedibles.length === 0 ? urlConsulta(lines) : null;
  const href = urlPedido(lines, { porConfirmar: estado === "fallo" });

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 overflow-y-auto overscroll-contain px-6">
        <div aria-live="polite" className="space-y-3 pt-4 empty:pt-0">
          {avisoDeshacer}
          {estado === "ok" && nCambios > 0 && (
            <p className="bg-muted px-4 py-3 text-sm">
              Actualizamos {nCambios === 1 ? "1 prenda" : `${nCambios} prendas`}{" "}
              con el precio y la disponibilidad de hoy. Revisa tu bolsa antes de
              pedir.
            </p>
          )}
          {estado === "fallo" && (
            <p className="bg-muted px-4 py-3 text-sm text-muted-foreground">
              No pudimos confirmar precios y disponibilidad. Puedes pedir igual:
              te los confirmamos por WhatsApp.
            </p>
          )}
        </div>

        <ul className="divide-y divide-border">
          {lines.map((line) => (
            <Linea
              key={line.varianteId}
              line={line}
              cambio={cambios.get(line.varianteId)}
              resaltada={line.varianteId === lastAdded}
              onQuitar={() => quitar(line)}
              onNavigate={onNavigate}
            />
          ))}
        </ul>
      </div>

      <div className="border-t border-hairline bg-surface px-6 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {enviado ? (
          <div role="status">
            <p className="font-medium">Te abrimos WhatsApp con tu pedido.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Envía el mensaje y coordinamos contigo el pago. Tu bolsa se queda
              guardada por si quieres ajustar algo.
            </p>
            {confirmarVaciar ? (
              <div className="mt-4 flex items-center gap-3 text-sm">
                <span>¿Vaciar la bolsa?</span>
                <button
                  type="button"
                  onClick={() => {
                    clearBag();
                    setEnviado(false);
                    setConfirmarVaciar(false);
                  }}
                  className="font-medium text-destructive underline underline-offset-4"
                >
                  Sí, vaciar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmarVaciar(false)}
                  className="underline underline-offset-4"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmarVaciar(true)}
                className="mt-4 text-sm underline underline-offset-4"
              >
                Vaciar bolsa
              </button>
            )}
          </div>
        ) : pedibles.length === 0 ? (
          <>
            <p className="font-medium">
              {lines.length === 1
                ? "La prenda de tu bolsa está agotada"
                : "Las prendas de tu bolsa están agotadas"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {hrefConsulta
                ? "Pregúntanos si van a volver o mira lo último que llegó."
                : "Mira lo último que llegó."}
            </p>
            {hrefConsulta && (
              <a
                href={hrefConsulta}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 h-13 w-full"
              >
                <MessageCircle
                  className="size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Consultar por WhatsApp
              </a>
            )}
            <a
              href={rutas.novedades}
              onClick={onNavigate}
              className="mt-2 flex min-h-11 items-center justify-center text-sm font-medium underline underline-offset-4"
            >
              Ver novedades
            </a>
          </>
        ) : (
          <>
            <div className="flex items-baseline justify-between">
              <span className="text-sm">Subtotal</span>
              <span className="text-xl font-medium tabular-nums">
                {formatPrecio(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Coordinamos el pago por WhatsApp.
            </p>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setEnviado(true)}
                className="btn-primary mt-4 h-13 w-full"
              >
                <MessageCircle
                  className="size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Pedir por WhatsApp
                {estado === "revisando" && (
                  <span className="sr-only"> (revisando precios)</span>
                )}
              </a>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">
                Por ahora no podemos recibir pedidos por WhatsApp desde la web.
              </p>
            )}
            {estado === "revisando" && (
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Revisando precios y disponibilidad…
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

interface LineaProps {
  line: BagLine;
  cambio?: Cambio;
  resaltada: boolean;
  onQuitar: () => void;
  onNavigate?: () => void;
}

function Linea({ line, cambio, resaltada, onQuitar, onNavigate }: LineaProps) {
  const href = `${rutas.producto(line.productoSlug)}${line.query ?? ""}`;
  const stepper =
    "inline-flex size-11 items-center justify-center transition-colors hover:bg-muted disabled:text-muted-foreground/50 disabled:hover:bg-transparent";

  return (
    <li className={`flex gap-4 py-5 ${resaltada ? "bag-line-added" : ""}`}>
      <a
        href={href}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden="true"
        className="shrink-0"
      >
        <span className="block aspect-product w-20 overflow-hidden bg-muted">
          {line.imagenUrl && (
            <img
              src={line.miniaturaUrl ?? line.imagenUrl}
              onError={(event) => {
                // La miniatura es de una publicación anterior: va la original.
                const img = event.currentTarget;
                if (line.miniaturaUrl && img.src !== line.imagenUrl)
                  img.src = line.imagenUrl!;
              }}
              alt=""
              width={80}
              height={100}
              className="size-full object-cover"
            />
          )}
        </span>
      </a>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <a
              href={href}
              onClick={onNavigate}
              className="text-sm underline-offset-4 hover:underline"
            >
              {line.nombre}
            </a>
            {line.valores.length > 0 && (
              <p className="mt-0.5 text-sm text-muted-foreground">
                {line.valores.join(" · ")}
              </p>
            )}
          </div>
          <p className="shrink-0 text-sm font-medium tabular-nums">
            {line.agotado ? (
              <span className="text-destructive">Agotado</span>
            ) : (
              formatPrecio(line.precio * line.cantidad)
            )}
          </p>
        </div>

        {cambio?.tipo === "precio" && cambio.precioAnterior != null && (
          <p className="mt-1 text-xs text-muted-foreground">
            Precio actualizado: antes {formatPrecio(cambio.precioAnterior)},
            ahora {formatPrecio(line.precio)} c/u.
          </p>
        )}
        {line.agotado && (
          <p className="mt-1 text-xs text-muted-foreground">
            {cambio?.tipo === "retirado"
              ? "Ya no está en la tienda. No entra en el pedido."
              : "Se agotó. No entra en el pedido."}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-3">
          {line.agotado ? (
            <span />
          ) : (
            <div className="inline-flex items-center rounded-full border border-hairline">
              <button
                type="button"
                onClick={() => setCantidad(line.varianteId, line.cantidad - 1)}
                disabled={line.cantidad <= 1}
                className={`${stepper} rounded-l-full`}
              >
                <Minus
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="sr-only">Quitar una de {line.nombre}</span>
              </button>
              <span
                className="min-w-8 text-center text-sm tabular-nums"
                aria-live="polite"
              >
                <span className="sr-only">Cantidad: </span>
                {line.cantidad}
              </span>
              <button
                type="button"
                onClick={() => setCantidad(line.varianteId, line.cantidad + 1)}
                disabled={line.cantidad >= MAX_CANTIDAD}
                className={`${stepper} rounded-r-full`}
              >
                <Plus className="size-4" strokeWidth={1.5} aria-hidden="true" />
                <span className="sr-only">Agregar una de {line.nombre}</span>
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onQuitar}
            className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Quitar<span className="sr-only"> {line.nombre}</span>
          </button>
        </div>
      </div>
    </li>
  );
}
