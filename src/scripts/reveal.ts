/**
 * Aparición al entrar en pantalla (DESIGN.md §Motion). El movimiento es CSS;
 * esto solo oculta los bloques que están debajo de la pantalla al cargar y los
 * muestra una vez cuando llegan. Sin JS o con movimiento reducido no hace nada.
 */
let observer: IntersectionObserver | undefined;

function iniciar() {
  observer?.disconnect();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("reveal-pendiente");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
    // Lo que ya está a la vista no se anima: nada parpadea al cargar.
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.classList.add("reveal-pendiente");
    observer.observe(el);
  }
}

// Con <ClientRouter /> se ejecuta en cada navegación, no solo en la carga.
document.addEventListener("astro:page-load", iniciar);
