# Manual y Guía Completa de LLMs (Modelos de Lenguaje Grande)

Este proyecto es un manual estático e interactivo en HTML5/CSS3/Vanilla JS que cubre de forma exhaustiva los conceptos, arquitectura, entrenamiento, patrones de prompting, RAG, agentes y mejores prácticas de los **Modelos de Lenguaje Grande (LLM)**.

## ✨ Características Principales
- 🌐 **Catálogo & Ecosistema de LLMs (11 Familias)**: Módulo interactivo con tarjetas detalladas, filtros por categoría (Propietarios, Open Weights, Razonamiento, SLMs, RAG) y matriz comparativa técnica de Claude, OpenAI, Gemini, Llama 4, Qwen, DeepSeek, Mistral, Gemma 3, Cohere, Phi-4 y Amazon Nova.
- 🎨 **Diseño Moderno & Tema Oscuro/Claro**: Paleta HSL personalizada, degradados tech, glassmorphism y persistencia de tema en `localStorage`.
- ⚡ **Arquitectura SPA Fluida**: Navegación rápida por pestañas y hash (`#introduccion`, `#ecosistema`, `#arquitectura`, etc.) sin recargas de página ni `iframe`.
- 🔍 **Buscador en Tiempo Real**: Filtrado instantáneo de términos clave en todo el manual con ventana modal de resultados.
- 🧮 **Calculadora de Tokens y Costos**: Estimador del consumo de tokens y precio aproximado por petición en APIs de OpenAI, Anthropic, Google, Meta, DeepSeek, Alibaba Qwen, Cohere, Microsoft y Amazon.
- 🧪 **Playground de Prompts**: Diseñador estructurado de prompts con botones de copia rápida al portapapeles.
- ❓ **Quiz Interactivo**: Evaluador de 5 preguntas técnicas con explicaciones y desglose de puntaje.
- 🖨️ **Modo Impresión & Exportación PDF**: Optimizado con `@media print` para generar un documento o libro PDF sin elementos de navegación.

## 🚀 Cómo Ejecutar
Abre el archivo `index.html` en cualquier navegador moderno o sirve la carpeta con cualquier servidor local (ej. `npx serve` o la extensión Live Server de VS Code).

## 📁 Estructura del Proyecto
- `index.html` – Página principal SPA con todo el contenido y componentes.
- `style.css` – Sistema de diseño CSS, variables HSL, animaciones y estilos `@media print`.
- `script.js` – Lógica interactiva de SPA, búsqueda, calculadora, playground de prompts y quiz.
- `sections/` – Copias modulares de cada sección temática.
- `plan.md` – Bitácora de trabajo del subproyecto.
- `README.md` – Documentación de uso.
