import { useEffect, useRef, useState } from "react";
import {
  pedirProductos,
  type FiltroProductos,
  type Resultado,
} from "@/lib/buscar";

/** La API puede estar dormida: pasado este tiempo se avisa que tarda. */
const LENTO_MS = 6000;

/**
 * Prendas pedidas a la API desde el navegador, de página en página. Las usan la
 * búsqueda y el filtro por talla. Con `filtro` en `null` no se pide nada.
 */
export function useProductosEnVivo(filtro: FiltroProductos | null) {
  const [intento, setIntento] = useState(0);
  const [estado, setEstado] = useState<"cargando" | "ok" | "error">("cargando");
  const [lento, setLento] = useState(false);
  const [productos, setProductos] = useState<Resultado[]>([]);
  const [total, setTotal] = useState(0);
  const [pagina, setPagina] = useState(1);
  const [hayMas, setHayMas] = useState(false);
  const [mas, setMas] = useState<"idle" | "cargando" | "error">("idle");
  const lista = useRef<HTMLUListElement>(null);
  /** Petición vigente: un filtro nuevo cancela también "Ver más". */
  const peticion = useRef<AbortController | null>(null);
  /** El filtro es un objeto nuevo en cada render: se compara por contenido. */
  const clave = JSON.stringify(filtro);

  useEffect(() => {
    setProductos([]);
    setMas("idle");
    if (!filtro) return;

    const control = new AbortController();
    peticion.current = control;
    setEstado("cargando");
    setLento(false);
    const aviso = window.setTimeout(() => setLento(true), LENTO_MS);
    pedirProductos(filtro, 1, control.signal)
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
  }, [clave, intento]);

  const verMas = async () => {
    const control = peticion.current;
    if (!filtro || !control || mas === "cargando") return;
    setMas("cargando");
    try {
      const { data, meta } = await pedirProductos(
        filtro,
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

  return {
    estado,
    lento,
    productos,
    total,
    hayMas,
    mas,
    lista,
    verMas,
    reintentar: () => setIntento((n) => n + 1),
  };
}

export type ProductosEnVivo = ReturnType<typeof useProductosEnVivo>;
