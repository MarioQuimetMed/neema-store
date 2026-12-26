import { PUBLIC_USE_MOCKS } from "astro:env/client";
import { MessageCircle } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getVariantesEnVivo } from "@/lib/en-vivo";
import { formatPrecio, formatRango } from "@/lib/format";
import {
  aplicarSeleccionAUrl,
  conColorDisponible,
  estadoValor,
  imagenesParaColor,
  indiceColor,
  rangoPrecios,
  resolverVariante,
  seleccionDesdeUrl,
  seleccionInicial,
  sonDeOtroColor,
  valoresElegidos,
  type Seleccion,
} from "@/lib/variantes";
import { whatsappUrl } from "@/lib/whatsapp";
import { addToBag, openBag } from "@/stores/bag";
import type { ProductoFicha, VariantePublica } from "@/types/catalogo";
import OptionPicker from "./OptionPicker";
import ProductGallery from "./ProductGallery";
import SizeGuide from "./SizeGuide";

/** La etiqueta "Consultando…" solo aparece si la consulta tarda (sin parpadeo). */
const CHECKING_LABEL_DELAY = 300;
/** Pasado este tiempo (Render dormido) se queda con los datos del build. */
const LIVE_TIMEOUT = 6000;

type Live = "checking" | "ok" | "failed";

interface Props {
  producto: ProductoFicha;
  /** Descripción y especificaciones (HTML estático de Astro). */
  children?: ReactNode;
}

/**
 * Ficha de producto (docs/PAGES.md §5.3). Galería y panel de compra comparten la
 * selección, por eso son una sola isla. El precio y la disponibilidad del build
 * se actualizan en vivo al hidratar (ADR 0001).
 */
export default function ProductDetail({ producto, children }: Props) {
  const [seleccion, setSeleccion] = useState<Seleccion>(() =>
    seleccionInicial(producto),
  );
  const [variantes, setVariantes] = useState<VariantePublica[]>(
    producto.variantes,
  );
  const [live, setLive] = useState<Live>(PUBLIC_USE_MOCKS ? "ok" : "checking");
  const [mostrarConsultando, setMostrarConsultando] = useState(false);
  const [faltante, setFaltante] = useState<number | null>(null);
  const [anuncio, setAnuncio] = useState("");
  const [botonArriba, setBotonArriba] = useState(false);
  const [pieVisible, setPieVisible] = useState(false);
  const barraVisible = botonArriba && !pieVisible;
  const boton = useRef<HTMLDivElement>(null);
  /** El color es una sugerencia: ni la URL ni la persona lo eligieron. */
  const colorSugerido = useRef(false);

  // URL → selección (el HTML estático no conoce la query): ?color=negro&talla=m
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    colorSugerido.current = params.has("talla") && !params.has("color");
    const pedida = seleccionDesdeUrl(producto, params, seleccion);
    const desdeUrl = colorSugerido.current
      ? conColorDisponible(producto, producto.variantes, pedida)
      : pedida;
    if (desdeUrl.some((id, i) => id !== seleccion[i])) setSeleccion(desdeUrl);
    // Solo al montar.
  }, []);

  // Selección → URL, para compartir la variante y que "atrás" funcione.
  useEffect(() => {
    const url = aplicarSeleccionAUrl(
      producto,
      seleccion,
      new URL(window.location.href),
    );
    if (url.href !== window.location.href) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [producto, seleccion]);

  // Precio y disponibilidad en vivo (docs/BACKEND.md §4.3).
  useEffect(() => {
    if (PUBLIC_USE_MOCKS) return;
    const controller = new AbortController();
    const etiqueta = window.setTimeout(
      () => setMostrarConsultando(true),
      CHECKING_LABEL_DELAY,
    );
    const limite = window.setTimeout(() => controller.abort(), LIVE_TIMEOUT);

    getVariantesEnVivo(
      producto.variantes.map((v) => v.id),
      controller.signal,
    )
      .then((porId) => {
        // Una variante que ya no viene dejó de ser visible: no se puede pedir.
        const nuevas = producto.variantes.map((v) => {
          const fresca = porId.get(v.id);
          return fresca
            ? { ...v, precio: fresca.precio, disponible: fresca.disponible }
            : { ...v, disponible: false };
        });
        const cambio = nuevas.some(
          (v, i) =>
            v.precio !== producto.variantes[i]!.precio ||
            v.disponible !== producto.variantes[i]!.disponible,
        );
        setVariantes(nuevas);
        if (colorSugerido.current) {
          setSeleccion((s) => conColorDisponible(producto, nuevas, s));
        }
        setLive("ok");
        if (cambio) setAnuncio("Actualizamos el precio y la disponibilidad.");
      })
      .catch(() => setLive("failed"))
      .finally(() => {
        window.clearTimeout(etiqueta);
        window.clearTimeout(limite);
      });

    return () => {
      controller.abort();
      window.clearTimeout(etiqueta);
      window.clearTimeout(limite);
    };
  }, [producto]);

  // Barra fija en móvil cuando el botón principal sale de la pantalla por arriba.
  useEffect(() => {
    const el = boton.current;
    if (!el) return;
    // El área observada se extiende muy por debajo de la pantalla: "debajo"
    // cuenta como visible y solo importa cruzar el borde superior. Así se
    // detecta aunque un scroll rápido salte de debajo a arriba sin pasar por
    // la pantalla.
    const observer = new IntersectionObserver(
      (entries) => setBotonArriba(!entries.at(-1)!.isIntersecting),
      { rootMargin: "0px 0px 100000px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // La barra se retira al llegar al pie de página, para no tapar sus enlaces.
  useEffect(() => {
    const pie = document.getElementById("site-footer");
    if (!pie) return;
    const observer = new IntersectionObserver((entries) =>
      setPieVisible(entries.at(-1)!.isIntersecting),
    );
    observer.observe(pie);
    return () => observer.disconnect();
  }, []);

  const c = indiceColor(producto);
  const colorId = c >= 0 ? (seleccion[c] ?? null) : null;
  const imagenes = useMemo(
    () => imagenesParaColor(producto.imagenes, colorId),
    [producto.imagenes, colorId],
  );

  const otroColor = sonDeOtroColor(imagenes, colorId);

  const variante = resolverVariante(variantes, seleccion);
  const { desde, hasta } = rangoPrecios(variantes);
  const precio = variante
    ? formatPrecio(variante.precio)
    : formatRango(desde, hasta);
  const hayStock = variantes.some((v) => v.disponible);
  const valores = valoresElegidos(producto, seleccion);
  const colorNombre =
    c >= 0
      ? producto.opciones[c]!.valores.find((v) => v.id === colorId)?.valor
      : undefined;

  const consultaWhatsapp = whatsappUrl(
    variante
      ? `Hola NEEMA, quiero consultar por ${producto.nombre} — ${valores.join(" / ")} (SKU ${variante.sku}).`
      : `Hola NEEMA, quiero consultar por ${producto.nombre}.`,
  );

  const elegir = (indice: number, valorId: number) => {
    colorSugerido.current = false;
    setSeleccion((actual) =>
      actual.map((id, i) => (i === indice ? valorId : id)),
    );
    if (faltante === indice) setFaltante(null);
  };

  const agregar = () => {
    const sinElegir = seleccion.findIndex((id) => id == null);
    if (sinElegir >= 0) {
      // No se deshabilita el botón: se guía a la opción que falta.
      setFaltante(sinElegir);
      const opcion = producto.opciones[sinElegir]!;
      document
        .querySelector<HTMLElement>(`#opcion-${opcion.id}-label`)
        ?.scrollIntoView({
          block: "center",
          behavior: "smooth",
        });
      document
        .querySelector<HTMLInputElement>(`input[name="opcion-${opcion.id}"]`)
        ?.focus({
          preventScroll: true,
        });
      return;
    }
    if (!variante?.disponible) return;
    addToBag({
      varianteId: variante.id,
      productoSlug: producto.slug,
      nombre: producto.nombre,
      valores,
      sku: variante.sku,
      precio: variante.precio,
      // Una foto de otro color en la bolsa haría dudar de lo que se pide.
      imagenUrl: otroColor ? null : (imagenes[0]?.url ?? null),
      miniaturaUrl: otroColor
        ? undefined
        : imagenes[0]?.foto?.srcset.split(" ")[0],
      query: aplicarSeleccionAUrl(
        producto,
        seleccion,
        new URL(window.location.href),
      ).search,
    });
    openBag();
  };

  const estado = variante
    ? variante.disponible
      ? { texto: "Disponible", clase: "text-success" }
      : { texto: "Agotado en esta combinación", clase: "text-destructive" }
    : !hayStock
      ? { texto: "Agotado", clase: "text-destructive" }
      : null;

  // Agotada la combinación elegida, o todo el producto: no hay nada que agregar.
  const agotada = variante != null ? !variante.disponible : !hayStock;

  const accion = agotada ? (
    consultaWhatsapp ? (
      <a
        href={consultaWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary w-full"
      >
        <MessageCircle
          className="size-5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        Consultar por WhatsApp
      </a>
    ) : (
      <p className="text-sm text-muted-foreground">
        Esta combinación está agotada.
      </p>
    )
  ) : (
    <button type="button" onClick={agregar} className="btn-primary w-full">
      Agregar a la bolsa
    </button>
  );

  return (
    <div className="md:grid md:grid-cols-2 md:gap-x-8 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
      <div className="-mx-4 min-w-0 md:mx-0 lg:col-span-7">
        <ProductGallery
          imagenes={imagenes}
          colorKey={colorId}
          altBase={
            colorNombre && !otroColor
              ? `${producto.nombre}, ${colorNombre}`
              : producto.nombre
          }
        />
      </div>

      <div className="mt-8 min-w-0 md:mt-0 lg:col-span-5">
        <div className="md:sticky md:top-24">
          <p className="text-label text-muted-foreground uppercase">
            {producto.categoria.nombre}
          </p>
          <h1 className="mt-2 font-display text-product">{producto.nombre}</h1>
          <p className="mt-4 text-xl font-medium tabular-nums">{precio}</p>

          {producto.opciones.length > 0 && (
            <div className="mt-8 space-y-7">
              {producto.opciones.map((opcion, i) => (
                <OptionPicker
                  key={opcion.id}
                  opcion={opcion}
                  seleccionado={seleccion[i] ?? null}
                  estadoDe={(valorId) =>
                    estadoValor(variantes, seleccion, i, valorId)
                  }
                  onSelect={(valorId) => elegir(i, valorId)}
                  error={
                    faltante === i
                      ? `Elige ${opcion.nombre.toLowerCase()}`
                      : null
                  }
                  accesorio={
                    opcion.codigo === "TALLA" && producto.guiaTallas ? (
                      <SizeGuide
                        guia={producto.guiaTallas}
                        producto={producto.nombre}
                        consulta={whatsappUrl(
                          `Hola NEEMA, tengo una duda con la talla de ${producto.nombre}.`,
                        )}
                      />
                    ) : undefined
                  }
                />
              ))}
            </div>
          )}

          <p role="status" className="text-sm text-muted-foreground">
            {otroColor && (
              <span className="mt-6 block">
                Aún no hay fotos en {colorNombre}. Las que ves son de otro
                color.
              </span>
            )}
          </p>

          <div className="mt-8 min-h-5 text-sm">
            {live === "checking" && mostrarConsultando ? (
              <p className="text-muted-foreground">
                Consultando disponibilidad…
              </p>
            ) : (
              estado && (
                <p className={`font-medium ${estado.clase}`}>{estado.texto}</p>
              )
            )}
          </div>

          <div ref={boton} className="mt-3">
            {accion}
          </div>

          {live === "failed" && (
            <p className="mt-3 text-sm text-muted-foreground">
              No pudimos consultar la disponibilidad. Puedes pedir igual por
              WhatsApp y te confirmamos.
              {consultaWhatsapp && (
                <>
                  {" "}
                  <a
                    href={consultaWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline underline-offset-4"
                  >
                    Escribir por WhatsApp
                  </a>
                </>
              )}
            </p>
          )}

          <p className="mt-4 text-sm text-muted-foreground">
            Pago coordinado por WhatsApp.
          </p>

          <p aria-live="polite" className="sr-only">
            {anuncio}
          </p>

          {children}
        </div>
      </div>

      {/* Barra fija en móvil (DESIGN.md §AddToBag). */}
      <div
        aria-hidden={!barraVisible}
        inert={!barraVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-250 lg:hidden ${
          barraVisible ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{producto.nombre}</p>
            <p className="text-sm font-medium tabular-nums">{precio}</p>
          </div>
          <div className="shrink-0 [&>*]:w-auto [&>*]:px-6">{accion}</div>
        </div>
      </div>
    </div>
  );
}
