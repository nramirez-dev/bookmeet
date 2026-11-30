# BookMeet

Prototipo funcional de la app móvil **BookMeet**, presentado en el Demo Day de ADM535.

BookMeet conecta a los lectores del Gran Santo Domingo: eventos literarios, clubes de lectura por género, lectores con gustos similares y encuentros presenciales en cafés, librerías y bibliotecas aliadas. Modelo freemium: gratis, con membresía Premium de RD$250/mes.

**Pruébala:** https://nramirez-dev.github.io/bookmeet/

En el celular, usa "Agregar a pantalla de inicio" para instalarla con su ícono y abrirla a pantalla completa.

## Qué incluye

- Registro con nombre y géneros favoritos, que personalizan la agenda y los lectores sugeridos.
- Agenda de eventos con búsqueda y filtro por zona (SD Este, DN, SD Norte).
- Detalle del evento con inscripción y entrada.
- Clubes de lectura con "Unirme" y un club exclusivo Premium.
- Lectores afines con porcentaje de afinidad y "Conectar".
- Perfil con racha de lectura, diario y planes Gratis / Premium.
- Funciona sin conexión después de la primera visita, y guarda el progreso en el celular.
- "Reiniciar demo" al final del Perfil deja la app limpia para presentar.

Los eventos, clubes y lectores son datos de ejemplo. No hay cuentas ni cobros reales.

## Tecnología

Un solo `index.html` con HTML, CSS y JavaScript sin dependencias, más `manifest.webmanifest` y `sw.js` para que se instale como app (PWA).
