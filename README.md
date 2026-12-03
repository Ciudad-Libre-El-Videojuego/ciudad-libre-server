# Servidor online de Ciudad Libre

Servidor multijugador de **Ciudad Libre**, un juego de mundo abierto. Es de código abierto (licencia MIT): cualquiera puede leer exactamente qué hace.

## Qué hace (y qué no)
- Reenvía a cada jugador la posición, animación y disparos de los demás.
- Entrega los impactos entre jugadores, el chat, la tabla de bajas/muertes y la hora del día compartida.
- **No guarda nada en disco**: no hay base de datos, cuentas ni contraseñas. Al reiniciarse, la partida se borra.
- En su consola escribe cuándo entra y sale cada jugador (con el nombre que eligió) y los mensajes del chat. Si se aloja en Render, esa consola queda en los registros de Render por un tiempo, como en cualquier hosting.
- Lo único que recibe de cada jugador es el nombre que elige, los colores de su personaje y su estado en la partida.
- No tiene dependencias externas: solo usa módulos que vienen con Node.js (`http`, `crypto`, `os`).

## Archivos
| Archivo | Para qué sirve |
|---|---|
| `index.js` | Punto de entrada: arranca el servidor en el puerto de la variable `PORT` (7777 si no hay). |
| `server.js` | Lógica de la partida: jugadores, mensajes, puntos y hora del día. |
| `ws.js` | Implementación mínima de WebSocket (RFC 6455). |
| `render.yaml` | Configuración para publicarlo gratis en Render. |

## Correrlo
```bash
node index.js
```
Necesita Node.js 18 o superior. Abrí `http://localhost:7777` para comprobar que está activo.

## Licencia
[MIT](LICENSE)
