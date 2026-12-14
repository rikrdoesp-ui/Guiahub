<p align="center"><img src="logo.svg" alt="GuiaHub" width="400"></p>

# GuiaHub
Tener control de tus finanzas como guía.

**Mis Servicios de Guía** es una app de un solo archivo (`index.html`) para que un guía turístico registre sus servicios, tarifas y cobros. Funciona sin internet y sin instalar nada: basta con abrir el archivo en el navegador.

## Qué hace

- **Calendario**: vista por mes o agenda, con colores según el estado del servicio y del pago.
- **Dashboard**: ingreso neto, cobrado, por cobrar y propinas; alerta de cobros atrasados; ingresos de los últimos 12 meses y ranking de proveedores.
- **Servicios**: tabla con filtros por año, mes, proveedor, estado y pago.
- **Tarifas**: precio por proveedor × tour × rango de pasajeros; la app sugiere la tarifa al registrar un servicio.
- **Circuitos de varios días**: se registran de una vez, con tarifa ajustable por día.
- **Proveedores y tours**: listas editables.

## Tus datos

Los datos se guardan solo en el navegador donde usas la app (localStorage); no se envían a ningún servidor.

- **Exportar datos** guarda un archivo .json con tus datos; **Importar datos** lo carga en otro equipo.
Haz respaldos de vez en cuando: si borras los datos del navegador, se pierden.

> No subas a este repositorio un archivo exportado *con datos*: el repositorio es público.

## Logo

- `logo.svg`: ícono con el nombre y el lema (se adapta a modo claro y oscuro).
- `icono.svg`: solo el ícono — el Puente de las Américas delante de la torre El Tornillo.

## Cambiar el código

`index.html` lleva una política de seguridad que solo ejecuta el código con su huella. Después de cada cambio en el `<script>` hay que actualizarla, o la app sale en blanco:

```
node csp.mjs
```
