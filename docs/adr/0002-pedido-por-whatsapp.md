# ADR 0002: pedido por WhatsApp, sin cuentas ni checkout

- **Estado:** aceptada
- **Fecha:** 2026-12-06

## Contexto

NEEMA es un emprendimiento que empieza. Su venta real se cierra por WhatsApp:
la tienda confirma la disponibilidad, acuerda el pago (QR, transferencia o
efectivo) y coordina la entrega.

El backend no tiene cuentas de cliente, carrito, pedidos online ni reserva de
stock, y su arquitectura dice explícitamente que los visitantes del catálogo no
tienen cuenta. Las ventas (`venta`) son de mostrador.

## Decisión

- **Bolsa local:** vive en el navegador (nanostores con `@nanostores/persistent`,
  clave `neema-bolsa`). No se envía al backend.
- **Pedir por WhatsApp:**
  1. se revalidan en vivo los precios y la disponibilidad (ADR 0001);
  2. se avisa de los cambios;
  3. se abre `https://wa.me/{PUBLIC_WHATSAPP_NUMBER}?text=…` con un mensaje que
     lista producto, color, talla, SKU, cantidad, subtotal y total
     (`docs/PAGES.md` §5.6).
- **Sin login, registro, checkout, pasarela de pago ni formularios de datos
  personales.** La tienda no guarda datos de los clientes.
- La bolsa no se vacía sola al enviar. La persona puede volver a ajustar.

## Alternativas descartadas

- **Checkout web con pago online:** exige cuentas o datos del cliente, pedidos,
  reserva de stock y una pasarela en el backend. Es prematuro para el volumen
  actual.
- **Botón de WhatsApp por producto, sin bolsa:** obliga a varios mensajes para un
  pedido de varias prendas.

## Consecuencias

- No hay reserva de stock: dos personas pueden pedir la última unidad y la tienda
  resuelve manualmente.
- El SKU va en el mensaje para que quien atiende identifique la variante sin
  ambigüedad.
- No se instalan librerías de formularios ni de autenticación.
- Si en el futuro se agrega checkout, se diseña primero en el backend (pedido,
  cliente, reserva) y se registra en un ADR nuevo que reemplace a este.
