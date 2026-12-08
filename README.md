# Encuesta de la clase

Laboratorio 1 de Programación Integrativa de Componentes Web (ESPE).

Interfaz en React con tres pantallas: registro, preguntas y administración.

Autor: Carlos Estéfano Ramírez Cevallos

## Cómo ejecutar

Requiere Node 22 LTS.

```bash
npm install
npm run dev
```

Abrir http://localhost:5173/

## Estructura

- `src/components`: un componente por archivo.
- `src/data/questions.js`: preguntas de prueba.
- `src/App.jsx`: compone las tres pantallas.

## Declaración de uso de IA

Herramienta: Claude (Anthropic) y GitHub Copilot, para ordenar el código.

Qué pedí: que desarrollara el laboratorio a partir del enunciado y me diera
una guía paso a paso.

Qué hizo la IA:

- Separó la interfaz en ocho componentes dentro de `src/components`.
- Creó `Panel` y pasó las opciones a `QuestionCard` como `children`.
- Asoció cada campo con su etiqueta y agregó las descripciones accesibles.

## Laboratorio 2: eventos y estado

La encuesta guarda las respuestas con `useState` en `App`; el encabezado
muestra cuántas preguntas llevas y el botón «Borrar mis respuestas» las limpia.

## Declaración de uso de IA (Laboratorio 2)

Herramienta: Claude (Anthropic).

Pedí apoyo a la IA para:

- Escribir los manejadores `onChange` y `onClick`.
- Guardar `answers` en `App` con `useState`.
- Mostrar el progreso en el encabezado a partir de `answers`.
- Cambiar `Panel` para que genere su id con `useId`.
