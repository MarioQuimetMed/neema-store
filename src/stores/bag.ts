import { persistentJSON } from "@nanostores/persistent";
import { atom, computed } from "nanostores";

/** Línea de la bolsa (docs/PAGES.md §5.6). Vive solo en el navegador. */
export interface BagLine {
  varianteId: number;
  productoSlug: string;
  nombre: string;
  /** Valores elegidos, legibles: ["Negro", "M"]. */
  valores: string[];
  sku: string;
  /** Precio vigente según la última revisión en vivo. */
  precio: number;
  imagenUrl: string | null;
  /** Versión liviana de `imagenUrl`; puede desaparecer en otra publicación. */
  miniaturaUrl?: string;
  /** Selección en la URL de la ficha ("?color=negro&talla=m"), para volver a ella. */
  query?: string;
  cantidad: number;
  /** Sin stock o retirada según la última revisión: no entra en el pedido. */
  agotado?: boolean;
}

/** Tope por línea: es un pedido por WhatsApp, no un mayorista. */
export const MAX_CANTIDAD = 10;

export const $bag = persistentJSON<BagLine[]>("neema-bolsa", []);

/** Drawer de la bolsa abierto (BagDrawer). */
export const $bagOpen = atom(false);

/** Última variante agregada: el drawer la resalta (pico de la experiencia). */
export const $lastAdded = atom<number | null>(null);

const enPedido = (lines: BagLine[]) => lines.filter((l) => !l.agotado);

export const $bagCount = computed($bag, (lines) =>
  lines.reduce((total, line) => total + line.cantidad, 0),
);

/** Subtotal de lo que se puede pedir (sin las líneas agotadas). */
export const $bagSubtotal = computed($bag, (lines) =>
  enPedido(lines).reduce(
    (total, line) => total + line.precio * line.cantidad,
    0,
  ),
);

/** Agrega una línea; si la variante ya está en la bolsa, suma la cantidad. */
export function addToBag(line: Omit<BagLine, "cantidad">, cantidad = 1): void {
  const lines = $bag.get();
  const existente = lines.find((l) => l.varianteId === line.varianteId);
  $bag.set(
    existente
      ? lines.map((l) =>
          l.varianteId === line.varianteId
            ? {
                ...l,
                ...line,
                agotado: false,
                cantidad: Math.min(MAX_CANTIDAD, l.cantidad + cantidad),
              }
            : l,
        )
      : [...lines, { ...line, cantidad }],
  );
  $lastAdded.set(line.varianteId);
}

export function setCantidad(varianteId: number, cantidad: number): void {
  const valor = Math.max(1, Math.min(MAX_CANTIDAD, cantidad));
  $bag.set(
    $bag
      .get()
      .map((l) =>
        l.varianteId === varianteId ? { ...l, cantidad: valor } : l,
      ),
  );
}

/** Quita una línea y devuelve una función para deshacerlo (en su posición). */
export function removeLine(varianteId: number): () => void {
  const lines = $bag.get();
  const indice = lines.findIndex((l) => l.varianteId === varianteId);
  const quitada = lines[indice];
  $bag.set(lines.filter((l) => l.varianteId !== varianteId));
  return () => {
    if (!quitada) return;
    const actual = $bag.get().filter((l) => l.varianteId !== varianteId);
    actual.splice(Math.min(indice, actual.length), 0, quitada);
    $bag.set(actual);
  };
}

export function clearBag(): void {
  $bag.set([]);
}

export function openBag(): void {
  $bagOpen.set(true);
}

export function closeBag(): void {
  $bagOpen.set(false);
}
