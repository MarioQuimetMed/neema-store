import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { rutas } from "@/lib/rutas";
import type { CategoriaPublica } from "@/types/catalogo";

const OPEN_DELAY = 100;
const CLOSE_DELAY = 150;

interface Props {
  categorias: CategoriaPublica[];
  currentPath: string;
}

/**
 * Navegación de escritorio con mega-menú (DESIGN.md §CategoryMenu).
 * Las raíces son enlaces reales (funcionan sin JS). El panel se abre al pasar
 * el mouse (con retardo) o con flecha abajo; Escape lo cierra y devuelve el foco.
 */
export default function DesktopNav({ categorias, currentPath }: Props) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const rootRefs = useRef(new Map<string, HTMLAnchorElement>());

  const schedule = (slug: string | null, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenSlug(slug), delay);
  };

  const close = (returnFocusTo?: string) => {
    window.clearTimeout(timer.current);
    setOpenSlug(null);
    if (returnFocusTo) rootRefs.current.get(returnFocusTo)?.focus();
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!openSlug) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close(openSlug);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openSlug]);

  const onRootKeyDown = (event: KeyboardEvent, categoria: CategoriaPublica) => {
    if (event.key !== "ArrowDown" || categoria.hijos.length === 0) return;
    event.preventDefault();
    window.clearTimeout(timer.current);
    setOpenSlug(categoria.slug);
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLAnchorElement>(`#mega-${categoria.slug} a`)
        ?.focus(),
    );
  };

  const isCurrent = (href: string) =>
    currentPath === href || currentPath.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Principal"
      className="hidden lg:block"
      onMouseLeave={() => schedule(null, CLOSE_DELAY)}
    >
      <ul className="flex items-center gap-1">
        <li>
          <a
            href={rutas.novedades}
            aria-current={isCurrent(rutas.novedades) ? "page" : undefined}
            onMouseEnter={() => schedule(null, OPEN_DELAY)}
            className="nav-link"
          >
            Novedades
          </a>
        </li>
        {categorias.map((categoria) => {
          const href = rutas.categoria(categoria.slug);
          const hasPanel = categoria.hijos.length > 0;
          const open = openSlug === categoria.slug;
          return (
            <li key={categoria.id}>
              <a
                ref={(el) => {
                  if (el) rootRefs.current.set(categoria.slug, el);
                }}
                href={href}
                aria-current={isCurrent(href) ? "page" : undefined}
                aria-expanded={hasPanel ? open : undefined}
                aria-controls={hasPanel ? `mega-${categoria.slug}` : undefined}
                onMouseEnter={() =>
                  schedule(hasPanel ? categoria.slug : null, OPEN_DELAY)
                }
                onKeyDown={(event) => onRootKeyDown(event, categoria)}
                className="nav-link"
                data-open={open || undefined}
              >
                {categoria.nombre}
              </a>
              {hasPanel && (
                <div
                  id={`mega-${categoria.slug}`}
                  hidden={!open}
                  onMouseEnter={() => schedule(categoria.slug, 0)}
                  onBlur={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                      )
                    ) {
                      close();
                    }
                  }}
                  className="absolute inset-x-0 top-full border-t border-hairline bg-surface shadow-lg"
                >
                  <div className="container-site grid grid-cols-4 gap-x-10 gap-y-8 py-10">
                    <a
                      href={href}
                      className="col-span-4 text-sm font-medium underline-offset-4 hover:underline"
                    >
                      Ver todo {categoria.nombre}
                    </a>
                    {categoria.hijos.map((hijo) => (
                      <div key={hijo.id}>
                        <a
                          href={rutas.categoria(hijo.slug)}
                          className="text-sm font-medium underline-offset-4 hover:underline"
                        >
                          {hijo.nombre}
                        </a>
                        {hijo.hijos.length > 0 && (
                          <ul className="mt-3 space-y-2.5">
                            {hijo.hijos.map((nieto) => (
                              <li key={nieto.id}>
                                <a
                                  href={rutas.categoria(nieto.slug)}
                                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                  {nieto.nombre}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {openSlug && (
        <div
          aria-hidden="true"
          onMouseEnter={() => schedule(null, CLOSE_DELAY)}
          onClick={() => close()}
          className="fixed inset-x-0 top-16 bottom-0 -z-10 bg-black/40"
        />
      )}
    </nav>
  );
}
