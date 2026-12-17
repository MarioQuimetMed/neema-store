import { useStore } from "@nanostores/react";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { $bagCount, $bagOpen, closeBag } from "@/stores/bag";
import BagContents from "./BagContents";

/**
 * Drawer de la bolsa desde la derecha (DESIGN.md §BagDrawer). <dialog> modal:
 * foco atrapado, Escape cierra y el resto de la página queda inerte.
 */
export default function BagDrawer() {
  const open = useStore($bagOpen);
  const count = useStore($bagCount);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  // Con las View Transitions, al cambiar de página el drawer queda cerrado.
  useEffect(() => {
    document.addEventListener("astro:before-swap", closeBag);
    return () => document.removeEventListener("astro:before-swap", closeBag);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="bolsa-titulo"
      onClose={closeBag}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeBag();
      }}
      className="bag-drawer m-0 ml-auto h-dvh max-h-none w-full max-w-none bg-surface p-0 text-foreground shadow-lg sm:w-[420px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline pr-2 pl-6">
          <h2 id="bolsa-titulo" className="font-medium">
            Tu bolsa
            {count > 0 && (
              <span className="ml-2 text-sm font-normal text-muted-foreground tabular-nums">
                {count === 1 ? "1 prenda" : `${count} prendas`}
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeBag}
            className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Cerrar bolsa</span>
          </button>
        </div>
        <BagContents activa={open} onNavigate={closeBag} />
      </div>
    </dialog>
  );
}
