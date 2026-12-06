# Misión Saber 🧭

PWA de estudio gamificada para Darío (5.º) y Hugo (2.º). HTML/CSS/JS sin frameworks ni compilación.
Funciona sin conexión una vez instalada y sincroniza el progreso entre dispositivos con Firebase.

## Qué hay dentro

| Archivo | Para qué |
| --- | --- |
| `index.html` | Toda la app (pantallas, juego, panel de padres) |
| `manifest.json`, `sw.js`, `icons/` | Instalación como app y modo sin conexión |
| `firebase-config.js` | Conexión con Firebase para sincronizar |
| `paquetes/indice.json` | Lista de temas que carga la app |
| `paquetes/*.json` | Un archivo por tema (formato en `FORMATO.md`) |

## Publicarla en GitHub Pages

1. Crea el repositorio `mision-saber` y sube todo el contenido de esta carpeta.
2. Settings → Pages → Deploy from a branch → `main` / raíz.
3. Abre `https://<tu-usuario>.github.io/mision-saber/` en el Chromebook y en el Linux Mint
   y pulsa «Instalar» en la barra de direcciones de Chrome.

Todas las rutas son relativas (`./`), así que no hace falta tocar nada para que funcione dentro de `/mision-saber/`.

## Añadir un tema nuevo

1. En el chat de Claude, sube las capturas del tema y pide «genera el paquete de tema» (habilidad *paquete-tema-mision-saber*).
2. Guarda el JSON en `paquetes/` y añade su nombre a `paquetes/indice.json`.
3. Haz commit: al abrir la app (con conexión) el tema aparece en los dos portátiles.

También puedes importarlo sin GitHub desde **Panel de padres → Importar** (solo en ese portátil).

## Cómo funciona el juego

- **Mapa por tema:** cada nivel es una isla. Se supera con un 70 % en el desafío (1★ ≥70 %, 2★ ≥85 %, 3★ = 100 %) y desbloquea la siguiente.
- **Jefe final:** 12 preguntas de todo el tema, con prioridad para las más falladas. Se vence con un 80 %.
- **Tarjetas con repaso espaciado (Leitner):** si la sabe, vuelve en 1, 2, 4, 8 y 16 días; si no, vuelve hoy.
- **Retos para pensar:** respuesta abierta → respuesta modelo → autoevaluación.
- **Misión de investigación:** pasos, fuentes, detector de bulos, notas y producto final.
- **XP, rangos, racha y 10 insignias.** Un día cuenta para la racha a partir de 20 XP.
- **Plan de estudio:** si pones fecha de examen en el panel de padres, la app reparte los niveles pendientes por días.
- **Sin pantalla ✏️:** retos en papel o con las manos (5 genéricos + los del tema). El niño pulsa «¡Hecho!» y tú lo apruebas en el panel; incluye juegos en familia con las tarjetas impresas.
- **Reto sin pantalla del día** en el inicio; el plan de estudio alterna días de pantalla y días de papel, y al terminar una sesión de estudio se propone un reto sin pantalla.
- **Imprimir (panel de padres):** ficha de repaso, tarjetas recortables (doblar por la mitad) y soluciones, eligiendo los niveles.
- **Sesión de estudio:** temporizador de 20 o 15 minutos con 5 de descanso y pautas de estudio.

## Jugadores

Al abrir la app sale «¿Quién va a jugar?». Cada niño tiene su progreso, su racha y sus insignias.
Los paquetes con `"alumno": "hugo"` solo le aparecen a Hugo. El perfil de Hugo usa **letra grande y lectura en voz alta**:
las preguntas se leen solas y todas tienen botón 🔊 (se puede cambiar en el Panel de padres).

## Aula virtual (EducaMadrid)

Cada tema tiene un botón «📚 Ver en el aula virtual» que abre su apartado (campo `aula` del paquete) y cada jugador
tiene el enlace a su clase en «Mi perfil». Los enlaces de cada niño se pueden cambiar en el Panel de padres → Jugadores.
La app no lee el aula sola (EducaMadrid no lo permite desde otra web y habría que guardar contraseñas):
para actualizar los temas, pide a Claude «revisa el aula de Darío/Hugo» con la sesión iniciada en el navegador de Claude.

## Sincronización entre dispositivos (Firebase)

Proyecto Firebase **mision-saber** (Realtime Database en europe-west1, acceso con Google). Cada persona entra con
**su propia cuenta de Google**:

1. Mamá o papá: Panel de padres → **Entrar con Google** → **Crear la familia**. Aparece el **código de la familia**.
2. Cada niño, en su ordenador y con su cuenta: Mi perfil → **Entrar con mi cuenta de Google** → escribe el código.
   Su cuenta queda vinculada a su perfil y la próxima vez entra directamente como él.

El progreso de los dos se comparte entre todos los dispositivos (☁️✓ en la cabecera). Sin sesión, cada dispositivo
guarda su progreso por separado (☁️✗) y al entrar se suma a la nube sin perder nada. Los puntos se cuentan por
dispositivo, así que dos personas jugando a la vez (o un adulto aprobando retos) no se pisan.

Datos: `familias/{fid}/codigo`, `familias/{fid}/miembros/{uid}`, `familias/{fid}/datos/config` y
`familias/{fid}/datos/progreso/{niño}`; `usuarios/{uid}/familia` apunta a la familia. Reglas publicadas:

```json
{"rules": {"usuarios": {"$uid": {".read": "auth != null && auth.uid === $uid", ".write": "auth != null && auth.uid === $uid"}}, "familias": {"$fid": {".read": "auth != null && data.child('miembros').child(auth.uid).exists()", "codigo": {".write": "auth != null && !data.exists() && newData.isString() && newData.val().length >= 6"}, "miembros": {"$uid": {".write": "auth != null && auth.uid === $uid && newData.child('codigo').val() === root.child('familias').child($fid).child('codigo').val()"}}, "datos": {".write": "auth != null && root.child('familias').child($fid).child('miembros').child(auth.uid).exists()"}}}}}
```

Dominio autorizado en Authentication: `pperezdelamanga.github.io`.

## Panel de padres

Entrada al pie de la pantalla de inicio. PIN inicial **1234** (cámbialo).
Ves notas por nivel, preguntas más falladas, respuestas a retos y notas de misiones; pones fechas de examen,
importas temas, añades jugadores y haces copia de seguridad del progreso.

## Próximos pasos posibles

- Botón «generar tema» con la API gratuita de Gemini desde el HP ProDesk.
