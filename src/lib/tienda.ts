/**
 * Datos de contacto de la tienda (docs/PAGES.md §5.7). Lo que está en `null` no
 * se muestra: aquí solo van datos reales confirmados por la tienda. El número
 * de WhatsApp va aparte, en PUBLIC_WHATSAPP_NUMBER.
 */
interface DatosTienda {
  /** Usuario de Instagram, sin "@". */
  instagram: string | null;
  /** Por ejemplo, "Lunes a sábado, de 9:00 a 19:00". */
  horario: string | null;
  /** Ciudad o dirección. */
  ubicacion: string | null;
  /** Ciudades o zonas de entrega. */
  entregas: string | null;
  /** Política de cambios, en una o dos frases. */
  cambios: string | null;
}

export const tienda: DatosTienda = {
  instagram: "neema_bolivia",
  horario: null,
  ubicacion: "Santa Cruz de la Sierra, Bolivia",
  entregas: null,
  cambios: null,
};
