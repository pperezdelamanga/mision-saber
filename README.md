# Misión Saber 🧭

PWA de estudio gamificada para Darío (5.º) y Hugo (2.º). HTML/CSS/JS sin frameworks ni compilación.
Funciona sin conexión una vez instalada y guarda el progreso en el navegador de cada portátil.

## Qué hay dentro

| Archivo | Para qué |
| --- | --- |
| `index.html` | Toda la app (pantallas, juego, panel de padres) |
| `manifest.json`, `sw.js`, `icons/` | Instalación como app y modo sin conexión |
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

## Panel de padres

Entrada al pie de la pantalla de inicio. PIN inicial **1234** (cámbialo).
Ves notas por nivel, preguntas más falladas, respuestas a retos y notas de misiones; pones fechas de examen,
importas temas, añades jugadores y haces copia de seguridad del progreso.

## Próximos pasos posibles

- Sincronizar el progreso entre portátiles con Firebase Realtime Database.
- Botón «generar tema» con la API gratuita de Gemini desde el HP ProDesk.
