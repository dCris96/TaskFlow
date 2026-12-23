# TaskFlow — Landing Page & UI Implementation

[![Live Demo](https://img.shields.io/badge/demo-online-6c47ff?style=for-the-badge)](https://tu-usuario.github.io/taskflow-landing/)
[![Repo](https://img.shields.io/badge/repo-GitHub-181717?style=for-the-badge)](https://github.com/tu-usuario/taskflow-landing)

![Movil y Escritorio](assets/screenshots/Capture.png)

Landing page de marketing y demostración interactiva desarrollada para **TaskFlow**, una herramienta de gestión de sprints y flujos de trabajo orientada a equipos remotos[cite: 1, 2, 3].

## Contexto del encargo (brief del cliente)

El proyecto se construyó a partir de un encargo de rediseño/lanzamiento enfocado en conversión y claridad visual:

- **Propuesta de valor inmediata:** presentar el producto en el *above the fold* con un titular directo (*"Organize your team’s work without the chaos."*), CTAs primarios/secundarios (*Get Started Free*, *View Demo*) y una vista previa del tablero (*Sprint Board* con columnas *To Do*, *In Progress*, *Done* y barra de progreso al 78%)[cite: 1].
- **Escaneo rápido de funcionalidades:** tres tarjetas de beneficios (*Smart Workflows*, *Real-Time Progress*, *Seamless Sync*) con iconografía limpia y copys breves[cite: 2].
- **Comparativa de planes sin fricción:** tabla de precios (*Basic* $9/mo, *Pro* $19/mo destacado como *Most Popular*, *Team* $49/mo) con selector *Monthly / Yearly* (*Save 20%*)[cite: 2].
- **Resolución de objeciones:** acordeón de preguntas frecuentes (*FAQ*) con estado expandido/colapsado y cierre footer minimalista (*Privacy*, *Terms*, *Contact*)[cite: 3].
- **Microinteracciones y rendimiento:** navbar con sombra dinámica al hacer scroll, menú móvil accesible, animaciones de revelación con `IntersectionObserver`, tilt 3D ligero en el mockup (`requestAnimationFrame`), interpolación numérica en precios y acordeón exclusivo.

## Secciones implementadas

- **Header / Navegación:** logo TaskFlow, enlaces a *Features*, *Pricing* y *FAQ*, botón *Start Free Trial* y menú responsive[cite: 1, 2, 3].
- **Hero + Mockup:** tablero *Sprint Board* con etiquetas (*Design*, *Engineering*, *Management*), avatares de asignación y resumen de avance[cite: 1].
- **Features Grid:** cuadrícula de 3 columnas para automatización, métricas en tiempo real e integraciones (*Slack*, *GitHub*, *Google Calendar*)[cite: 2].
- **Pricing Section:** toggle de facturación mensual/anual con actualización animada de precios y notas de cobro[cite: 2].
- **FAQ Accordion:** preguntas sobre cancelación, prueba gratuita, migración desde Trello/Asana y seguridad de datos[cite: 3].

## Stack y enfoque técnico

- **Estructura:** HTML5 semántico con atributos ARIA (`aria-expanded`, `aria-hidden`, `aria-checked`).
- **Estilos:** CSS modular con variables personalizadas, layout Flexbox/Grid y animación fluida de acordeón con `grid-template-rows: 0fr` → `1fr`.
- **Interactividad:** Vanilla JavaScript (listeners pasivos, `IntersectionObserver`, `requestAnimationFrame` y respeto a `prefers-reduced-motion`).