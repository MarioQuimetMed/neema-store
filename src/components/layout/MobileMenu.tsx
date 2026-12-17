import { ChevronLeft, ChevronRight, Menu, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { rutas } from "@/lib/rutas";
import type { CategoriaPublica } from "@/types/catalogo";

interface Props {
  categorias: CategoriaPublica[];
}

/**
 * Menú móvil: drawer desde la izquierda con navegación por niveles
 * (DESIGN.md §CategoryMenu). Usa <dialog> modal: foco atrapado, Escape
 * cierra y el resto de la página queda inerte.
 */
export default function MobileMenu({ categorias }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  /** Pila de niveles abiertos: [] = raíz. */
  const [stack, setStack] = useState<CategoriaPublica[]>([]);
  const current = stack.at(-1);
  const items = current ? current.hijos : categorias;
  const nav = useRef<HTMLElement>(null);
  const changedLevel = useRef(false);

  // Al cambiar de nivel, el botón pulsado desaparece: el foco pasa al primer
  // enlace del nivel nuevo para no perderse.
  useEffect(() => {
    if (!changedLevel.current) return;
    changedLevel.current = false;
    nav.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [stack]);

  const goTo = (next: CategoriaPublica[]) => {
    changedLevel.current = true;
    setStack(next);
  };

  const open = () => {
    setStack([]);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted lg:hidden"
      >
        <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
        <span className="sr-only">Abrir menú</span>
      </button>

      <dialog
        ref={dialog}
        aria-label="Menú"
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="mobile-drawer m-0 h-dvh max-h-none w-full max-w-none bg-surface p-0 text-foreground shadow-lg sm:w-96"
      >
        <div className="flex h-full flex-col overscroll-contain">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-2">
            {current ? (
              <button
                type="button"
                onClick={() => goTo(stack.slice(0, -1))}
                className="inline-flex h-11 items-center gap-1 rounded-full pr-4 pl-2 text-sm font-medium transition-colors hover:bg-muted"
              >
                <ChevronLeft
                  className="size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {stack.at(-2)?.nombre ?? "Menú"}
              </button>
            ) : (
              <span className="pl-3 text-label text-muted-foreground uppercase">
                Menú
              </span>
            )}
            <button
              type="button"
              onClick={close}
              className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-muted"
            >
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">Cerrar menú</span>
            </button>
          </div>

          <nav
            ref={nav}
            aria-label={current ? current.nombre : "Principal"}
            className="flex-1 overflow-y-auto"
          >
            {current && (
              <h2 className="px-5 pt-6 pb-2 font-display text-title">
                {current.nombre}
              </h2>
            )}
            <ul className="py-2">
              <li>
                <a
                  href={
                    current ? rutas.categoria(current.slug) : rutas.novedades
                  }
                  className="flex min-h-12 items-center px-5 text-base font-medium"
                >
                  {current ? `Ver todo ${current.nombre}` : "Novedades"}
                </a>
              </li>
              {items.map((categoria) => (
                <li key={categoria.id}>
                  {categoria.hijos.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => goTo([...stack, categoria])}
                      className="flex min-h-12 w-full items-center justify-between px-5 text-left text-base"
                    >
                      {categoria.nombre}
                      <ChevronRight
                        className="size-5 text-muted-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <a
                      href={rutas.categoria(categoria.slug)}
                      className="flex min-h-12 items-center px-5 text-base"
                    >
                      {categoria.nombre}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {!current && (
            <div className="border-t border-hairline p-5">
              <a
                href={rutas.buscar}
                className="flex h-11 items-center gap-2 rounded-full border border-hairline bg-background px-4 text-muted-foreground"
              >
                <Search
                  className="size-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                Buscar prendas…
              </a>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
