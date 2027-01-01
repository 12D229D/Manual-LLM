# Plan del proyecto Manual de LLM

## 🏗️ Arquitectura

- **Patrón**: SPA monolítica vanilla con enrutamiento por hash (`#sección`).

```text
Manual-LLM/
├── index.html             # SPA completa con navegación interactiva
├── style.css              # Tema oscuro premium (Inter + Fira Code)
├── script.js              # Router hash, búsqueda, calculadora, quiz, tabs
└── plan.md
```

## 🧠 Paradigma de Programación

- **Imperativo/Procedimental + Event-Driven**
- La navegación SPA, búsqueda y herramientas interactivas (Calculadora de Tokens, Prompt Lab, Quiz) se implementan de forma **imperativa** con funciones que manipulan el DOM.
- Toda la interacción del usuario es **event-driven** (hash change, click, input, keydown).

## Tareas
- [x] Crear estructura de carpetas
- [x] Implementar SPA en index.html con navegación interactiva sin iframe
- [x] Diseñar sistema de estilos responsivo con tema oscuro/claro y glassmorphism (style.css)
- [x] Crear y enriquecer secciones de contenido técnico:
  - [x] introduccion.html (Conceptos, evolución histórica, tokens, embeddings)
  - [x] arquitectura.html (Self-Attention, Transformer, RoPE, MoE, KV-Cache)
  - [x] entrenamiento.html (Pre-entrenamiento, SFT, RLHF, DPO, Prompting)
  - [x] usos.html (RAG, Agentes, Protocolo MCP, Visión)
  - [x] mejores-practicas.html (Prompt Injection, Guardrails, LLM-as-a-Judge, Cuantización GGUF/AWQ)
- [x] Añadir búsqueda interna en tiempo real con modal de resultados
- [x] Generar versión imprimible limpia (CSS @media print)
- [x] Incluir diagramas conceptuales de procesamiento e inferencia Transformer
- [x] Implementar Herramientas Interactivas:
  - [x] Calculadora de Tokens y Estimación de Costos de API
  - [x] Prompt Engineering Lab (Generador estructurado con copia rápida)
  - [x] Quiz interactivo de evaluación con 5 preguntas y retroalimentación inmediata
- [x] Crear e integrar la sección Ecosistema & Catálogo de 11 LLMs Destacados (Claude, OpenAI, Gemini, Llama 4, Qwen, DeepSeek, Mistral, Gemma 3, Cohere, Phi-4, Amazon Nova) con filtros interactivos por categoría y matriz comparativa.
- [x] Añadir README.md con instrucciones de uso e historial de mejoras

## Historial de Cambios (2026-08-09)
- Incorporación del catálogo de 11 modelos de lenguaje (Claude, OpenAI, Gemini, Llama 4, Qwen, DeepSeek, Mistral, Gemma 3, Cohere, Phi-4, Amazon Nova).
- Implementación de la botonera de filtros interactivos por categoría (API, Open Weights, Razonamiento, SLMs, RAG Enterprise).
- Creación de la Matriz Comparativa Técnica de LLMs con especificaciones clave.
- Ampliación del motor de cálculo de tokens y tarifas de API en la Calculadora Interactivas.

## Historial de Cambios (2026-07-29)
- Rediseño UI/UX completo a Dark Tech Premium con tipografías Google Fonts (Inter + Fira Code).
- Migración de arquitectura con iframe a SPA nativa basada en enrutamiento por hash (`#`).
- Implementación de motor de búsqueda global en cliente (`script.js`).
- Incorporación de 3 herramientas interactivas complejas (Calculadora, Generator de Prompts, Quiz).
- Adición de hoja de estilos de impresión `@media print` para exportación directa a PDF.

## 🕒 Versionado, Fechas e Historial del Proyecto
- **Versión Actual del Proyecto (SemVer)**: `v1.1.0`
- **Fecha de Inicio / Creación**: `2026-07-28`
- **Última Actualización**: `2026-10-17`
- **Estado del Ciclo de Vida**: ✅ Completado y Desplegado en Producción
- **Versiones de Software / Stack**: HTML5 Semántico + CSS3 (Variables HSL) + JavaScript ES2024+ (ES Modules) + SQLite 3.45+ (`schema.sql`) *(ver [`VERSIONING.md`](../docs/guides/VERSIONING.md) y [`TECH_STACK.md`](../docs/ops-infra/TECH_STACK.md))*

## 🌐 Propósito de Visibilidad y Destino Remoto (Recomendación Estratégica)
- **Nivel de Visibilidad Recomendado**: `Público (Open Source / Portafolio)`
- **Plataforma Remota Recomendada**: `GitHub` (`12D229D`)
- **Plataforma de Despliegue CI/CD Sugerida**: `GitHub Pages / Cloudflare Pages`
- **Justificación de Recursos**: Proyecto interactivo de vitrina, manual técnico HTML5, simulador o videojuego web; aprovecha el hosting gratuito de GitHub Pages y los minutos ilimitados de GitHub Actions en repositorios públicos (< 1 GB).

## Estado actual

🟢 **Completado** — 18 tareas completadas, 0 pendientes (sincronizado en auditoría 2026-10-03).

## 🕒 Versionado, Fechas e Historial del Proyecto
- **Versión Actual del Proyecto (SemVer)**: `v1.1.1`
- **Última Actualización**: `2027-01-01`

## 📜 Historial de Cambios
| Fecha | Versión | Hito / Detalle Histórico |
|---|---|---|
| 2027-01-01 | v1.1.1 | Cambio de marca Codex → Future Systems |


