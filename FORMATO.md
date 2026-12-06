# Formato del paquete de tema (versión 1)

Cada tema es un archivo JSON en `paquetes/`. La app lee `paquetes/indice.json` para saber cuáles hay.
También se puede importar un paquete suelto desde el Panel de padres.

## indice.json

```json
{ "paquetes": ["mat5-t3-porcentajes.json", "cn5-t3-cuerpo.json"] }
```

## Paquete

```json
{
  "formato": 1,
  "id": "cn5-t3-cuerpo",              // único, sin espacios
  "alumno": "dario",                   // perfil al que va dirigido
  "curso": "5.º Primaria",
  "asignatura": "Ciencias de la Naturaleza",
  "tema": 3,
  "titulo": "Conocemos nuestro cuerpo",
  "emoji": "🫀",                       // opcional, para el mapa
  "examen": "2026-12-15",              // opcional (AAAA-MM-DD): activa el plan de estudio
  "idioma": "en-GB",                   // opcional: voz para leer en alto (por defecto es-ES)
  "aula": "https://aulavirtual3…",     // opcional: enlace al apartado del aula virtual (botón en el tema)
  "niveles": [ Nivel, ... ],           // de 3 a 7, en el orden del libro
  "retos": [ Reto, ... ],              // preguntas abiertas para pensar (altas capacidades)
  "mision": Mision,                    // opcional: misión de investigación
  "papel": [ RetoPapel, ... ]          // opcional: retos sin pantalla propios del tema
}
```

### Nivel (una isla del mapa)

```json
{
  "id": "digestivo",
  "titulo": "El aparato digestivo",
  "resumen": "Texto con **negritas**, listas con '- ' o '1. ' y subtítulos con '### '.",
  "esquema": { "texto": "Aparato digestivo", "hijos": [ { "texto": "Tubo digestivo", "hijos": [] } ] },
  "tarjetas": [ { "id": "dig-1", "frente": "¿Qué es la absorción?", "reverso": "El paso de los nutrientes a la sangre en el intestino delgado." } ],
  "preguntas": [ Pregunta, ... ]
}
```

- `esquema`: árbol de 2 o 3 niveles; textos cortos (máx. ~40 caracteres).
- `tarjetas`: 5–10 por nivel. Una idea por tarjeta.
- `preguntas`: 5–10 por nivel. Se supera el nivel con un 70 % de aciertos.

### Pregunta (cuatro tipos)

```json
{ "id": "dig-q1", "tipo": "test", "enunciado": "...", "opciones": ["A", "B", "C"], "correcta": 1, "explicacion": "..." }
{ "id": "dig-q2", "tipo": "vf", "enunciado": "...", "correcta": false, "explicacion": "..." }
{ "id": "dig-q3", "tipo": "respuesta", "enunciado": "...", "respuestas": ["45", "45 €"], "explicacion": "..." }
{ "id": "dig-q4", "tipo": "ordenar", "enunciado": "Ordena...", "items": ["primero", "segundo", "tercero"], "explicacion": "..." }
```

- `correcta` en `test` es el índice (empezando en 0).
- `respuesta`: se compara sin mayúsculas, tildes ni espacios sobrantes; la coma y el punto decimal valen igual.
- `ordenar`: `items` va en el orden correcto; la app lo desordena.
- `explicacion` es obligatoria: se muestra siempre después de responder.

### Reto

```json
{ "id": "r1", "titulo": "¿Verdad o bulo?", "enunciado": "...", "pista": "...", "solucion": "Respuesta modelo para comparar." }
```

El niño escribe su respuesta, luego ve la respuesta modelo y se autoevalúa.

### Misión de investigación

```json
{
  "titulo": "Detectives del oxígeno",
  "pregunta": "¿Por qué los astronautas pierden músculo en el espacio?",
  "por_que": "Por qué merece la pena investigarlo (1–2 frases).",
  "pasos": ["Paso 1", "Paso 2", "..."],
  "fuentes": [ { "nombre": "Nombre de la fuente", "url": "https://..." } ],
  "bulos": ["Señal para desconfiar de una fuente", "..."],
  "productos": ["Póster", "Vídeo de 1 minuto", "Explicación a la familia"]
}
```

### Reto sin pantalla (RetoPapel)

```json
{ "id": "p-pulso", "titulo": "Científico del pulso", "enunciado": "Lo que hay que hacer en papel o con las manos.", "solucion": "Qué debe comprobar el adulto al revisarlo (opcional)." }
```

Además de los del paquete, la app añade a todos los temas 5 retos genéricos (esquema de memoria, profe por un día,
fábrica de tarjetas, cómic del tema y preguntas para tu hermano). El niño pulsa «¡Hecho!» y el reto queda pendiente
hasta que un adulto lo aprueba en el Panel de padres.
