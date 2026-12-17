import { useStore } from "@nanostores/react";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { rutas } from "@/lib/rutas";
import { $bagCount, openBag } from "@/stores/bag";

/**
 * Acceso a la bolsa con contador. El número aparece después de hidratar
 * (la bolsa vive en localStorage), para no romper la hidratación.
 */
export default function BagButton() {
  const count = useStore($bagCount);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const visible = mounted ? count : 0;

  return (
    <a
      href={rutas.bolsa}
      onClick={(event) => {
        // En /bolsa el enlace no hace falta; en el resto abre el drawer.
        if (window.location.pathname.startsWith(rutas.bolsa)) return;
        event.preventDefault();
        openBag();
      }}
      aria-haspopup="dialog"
      className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-2.5 transition-colors hover:bg-muted"
    >
      <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden="true" />
      <span className="sr-only">Bolsa</span>
      <span aria-live="polite" className="text-sm font-medium tabular-nums">
        {visible > 0 && (
          <>
            {visible}
            <span className="sr-only">
              {" "}
              {visible === 1 ? "prenda" : "prendas"}
            </span>
          </>
        )}
      </span>
    </a>
  );
}
