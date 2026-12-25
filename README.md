![PHP](https://img.shields.io/badge/PHP-8.x-777BB4?style=for-the-badge&logo=php)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js)
![Apache](https://img.shields.io/badge/Apache-D22128?style=for-the-badge&logo=apache)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git)
![Leaflet](https://img.shields.io/badge/Leaflet-199E4A?style=for-the-badge&logo=leaflet)
![Android_Studio](https://img.shields.io/badge/Android_Studio-3DDC84?style=for-the-badge&logo=android-studio)
![Google_Chrome](https://img.shields.io/badge/Google_Chrome-4285F4?style=for-the-badge&logo=google-chrome)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare)

# TechLearn 360 — Plataforma Web y Aula 3D / VR Interactiva

**Aprende. Practica. Aplica.**

**TechLearn 360** es una plataforma digital de formación y asistencia tecnológica que combina una landing page moderna, un **Aula 3D navegable en pantalla completa («Aula TechLearn 360»)** construida con **React, TypeScript y Three.js / WebXR**, y una arquitectura base en **Unity 6 + OpenXR** preparada para evolucionar hacia una aplicación autónoma para **Meta Quest 3S**.

### 🚀 Proyecto desplegado

[![Ver proyecto desplegado en Vercel](https://img.shields.io/badge/Ver_Demo_en_Vivo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/tenerifedev/metaquest)

> 🔗 **Enlace directo al despliegue:** [https://vercel.com/tenerifedev/metaquest](https://vercel.com/tenerifedev/metaquest)

![Vista principal del entorno inmersivo TechLearn 360](./src/assets/images/hero_vr_learning_workspace_1795459363216.jpg)

---

## Índice

- [Proyecto desplegado](#-proyecto-desplegado)
- [Descripción general](#descripción-general)
- [Galería visual del proyecto](#galería-visual-del-proyecto)
- [Experiencia VR: Aula TechLearn 360](#experiencia-vr-aula-techlearn-360)
- [Arquitectura de la landing page](#arquitectura-de-la-landing-page)
- [Aplicación nativa VR para Meta Quest 3S](#aplicación-nativa-vr-para-meta-quest-3s)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Instalación y ejecución local](#instalación-y-ejecución-local)
- [Seguridad y arquitectura sin claves expuestas](#seguridad-y-arquitectura-sin-claves-expuestas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Autor](#autor)

---

## Descripción general

TechLearn 360 nace para reducir la brecha entre la teoría y la práctica tecnológica diaria en estudiantes, personas en búsqueda de empleo, autónomos, pequeñas empresas y profesionales del sector digital.

En esta primera versión (`v1`), toda la experiencia educativa funciona de manera **100 % local en el navegador** (sin requerir claves de API externas ni configuración compleja), separando limpiamente la capa de interfaz y los proveedores de datos para facilitar la futura integración con un backend seguro.

### Pilares principales

- **Aula 3D y WebXR:** Espacio tridimensional navegable en primera persona con 5 estaciones educativas independientes y soporte de detección WebXR.
- **Inteligencia artificial educativa:** Asistente estructurado con explicaciones claras, ejemplos prácticos y evaluación guiada de prompts.
- **Realidad aumentada y exploración 3D:** Inspección interactiva de componentes tecnológicos con vista explotada, rotación y zoom.
- **Evolución a Meta Quest 3S:** Estructura del proyecto Unity 6 + OpenXR (`unity-vr-app/`) lista para compilación autónoma en Android ARM64.

---

## Galería visual del proyecto

| Aula VR TechLearn 360 (Meta Quest 3S) | Asistente educativo con IA |
| :---: | :---: |
| ![Aula inmersiva TechLearn 360 VR](./src/assets/images/meta_quest_classroom_vr_1795459363708.jpg) | ![Asistente de inteligencia artificial educativa](./src/assets/images/ai_assistant_learning_1795464986378.jpg) |

| Realidad aumentada y modelos 3D | Espacio de aprendizaje integrado |
| :---: | :---: |
| ![Modelos 3D y realidad aumentada](./src/assets/images/ar_devices_3d_models_1795459363741.jpg) | ![Espacio de aprendizaje holográfico con IA](./public/assets/aistudio/Espacio_de_aprendizaje_hologr_fico_con_IA-1_759cb735.png) |

<details>
<summary>Ver infografías y visión conceptual de TechLearn 360</summary>

![Visión de aprendizaje del futuro TechLearn 360](./public/assets/aistudio/TechLearn_360__Aprendizaje_del_futuro-8_3887eb8f.png)

![Infografía de innovación educativa TechLearn 360](./public/assets/aistudio/Infograf_a_TechLearn_360__Innovaci_n_Educativa-5_740191e2.png)

</details>

---

## Experiencia VR: Aula TechLearn 360

El **Aula TechLearn 360** se lanza bajo demanda en pantalla completa desde la landing page (al pulsar *Entrar en el Aula 3D* o *Comenzar ahora*) y recrea una sala tecnológica curva iluminada con líneas LED cian y turquesa, suelo oscuro ligeramente reflectante y un amplio ventanal panorámico.

### Navegación y controles

- **Desplazamiento libre:** Teclas `WASD` o flechas de dirección con colisiones suaves dentro de la sala, además de controles táctiles en dispositivos móviles.
- **Cámara interactiva:** Giro de vista con ratón o gestos táctiles, más transiciones suaves de cámara al acercarse o seleccionar una estación.
- **Accesibilidad y salida rápida:** Pantalla de bienvenida inicial, barra de navegación rápida entre zonas y botón fijo para salir del aula virtual en cualquier momento.
- **Compatibilidad WebXR:** Detección real de soporte WebXR en navegadores y visores compatibles.

### 5 estaciones interactivas independientes

1. **Desarrollo Web en 3D:** Mural con bloques tridimensionales flotantes (`<header>`, `<nav>`, `<main>`, `<footer>`), explicación de cada etiqueta y ejercicio práctico de ensamblaje.
2. **Ciberseguridad (Laboratorio de Phishing):** Correo electrónico simulado para identificar señales de riesgo, clasificar el mensaje y revisar la explicación detallada de cada indicador.
3. **Inteligencia Artificial Educativa:** Asistente local desacoplado (`src/aula3d/localAiService.ts`) con consultas guiadas, ejemplos y práctica de diseño de prompts.
4. **Exploración 3D y Hardware:** Ordenador tridimensional interactivo con vista desmontable/explotada, selección de componentes clave, rotación y zoom.
5. **Mi Progreso:** Registro local de actividades completadas persistido en `localStorage`, con posibilidad de reinicio para volver a practicar.

---

## Arquitectura de la landing page

La página principal sigue una narrativa visual continua con transiciones suaves entre secciones:

1. **Hero principal** — Propuesta de valor y acceso directo al Aula 3D.
2. **Experiencia VR, Aula TechLearn 360** — Bloque protagonista con puente visual de pilares, vista previa y acceso al aula inmersiva y especificaciones Unity/Quest 3S.
3. **Soluciones tecnológicas y problema que resolvemos** — Cuatro pilares con modal de detalle y alcance v1 vs. futuras versiones.
4. **Formación (Cómo funciona)** — Recorrido estructurado en 4 pasos.
5. **Inteligencia artificial** — Explicaciones adaptadas, práctica de prompts y enlace directo al módulo IA del aula.
6. **Realidad aumentada** — Selector interactivo de casos de uso y enlace al explorador 3D.
7. **Público objetivo** — Perfiles de estudiantes, empleo, autónomos, pymes y profesionales.
8. **Modelo de suscripción y diferenciación** — Modalidades previstas y tabla transparente de hoja de ruta.
9. **Preguntas frecuentes (FAQ)** — Acordeón interactivo sobre la plataforma, VR y compatibilidad.
10. **Contacto** — Formulario con validación en cliente, preselección de servicio y resumen local copiable (sin envío externo en v1).
11. **Footer** — Navegación, acceso a la demostración VR y modales legales.

---

## Aplicación nativa VR para Meta Quest 3S

El directorio `unity-vr-app/` contiene la base del proyecto nativo diseñado para **Unity 6 (6000.x LTS)**, **OpenXR**, **XR Interaction Toolkit** y **Meta XR All-in-One SDK**, orientado a ejecución autónoma en **Meta Quest 3S (Android ARM64)**.

- Gestión de escena y confort VR (`ClassroomSceneManager.cs`, `VRAccessibilityAndComfort.cs`).
- Menú espacial e interacciones (`SpatialMenuController.cs`).
- Experiencias educativas en C# (`WebDev3DExperience.cs`, `AIInteractiveExperience.cs`, `CybersecurityPhishingLab.cs`, `ModelExplorer3DExperience.cs`).
- Capa de progreso desacoplada (`LearningProgressService.cs`).
- Guía detallada de configuración y compilación APK en [`unity-vr-app/README.md`](./unity-vr-app/README.md).

---

## Tecnologías utilizadas

- **Frontend Web:** React 19, TypeScript, Vite 8, Tailwind CSS v4.
- **Gráficos 3D e inmersión:** Three.js, WebGL, WebXR API.
- **Iconografía y movimiento:** Lucide React, Motion.
- **Aplicación VR nativa (base):** Unity 6, C#, OpenXR, XR Interaction Toolkit (Meta Quest 3S).

---

## Estructura del repositorio

```text
.
├── index.html                        # Punto de entrada HTML y metadatos
├── package.json                      # Dependencias y scripts de desarrollo/build
├── vite.config.ts                    # Configuración de Vite y Tailwind CSS
├── public/
│   └── assets/aistudio/              # Infografías y recursos visuales estáticos
├── src/
│   ├── App.tsx                       # Composición principal de la landing y montaje del Aula 3D
│   ├── index.css                     # Variables de tema, tipografías y degradados de transición
│   ├── assets/images/                # Imágenes principales de la interfaz y demostraciones
│   ├── aula3d/
│   │   ├── Aula3DViewport.tsx        # Motor interactivo en pantalla completa, controles y HUD
│   │   ├── StationPracticeModal.tsx  # Prácticas interactivas de las 5 estaciones
│   │   ├── aulaConfig.ts             # Datos estructurados de estaciones y ejercicios locales
│   │   ├── hallSceneBuilder.ts       # Construcción de la sala curva 3D y sus 5 estaciones
│   │   └── localAiService.ts         # Servicio local desacoplado de IA educativa
│   ├── components/                   # Secciones de la landing, modales y transiciones SVG
│   ├── data/                         # Contenidos estructurados y configuración del sitio
│   └── three/                        # Utilidades y tipos compartidos de escenas Three.js
└── unity-vr-app/                     # Proyecto base Unity 6 + OpenXR para Meta Quest 3S
    ├── Assets/Scripts/               # Scripts C# de navegación, confort y laboratorios VR
    ├── Docs/                         # Documentación de arquitectura y compilación Quest 3S
    ├── Packages/                     # Manifiesto de paquetes OpenXR / XRIT
    └── README.md                     # Guía específica del proyecto Unity VR
```

---

## Instalación y ejecución local

### Requisitos previos

- **Node.js 18+** y **npm** (o **Bun**).
- Navegador moderno con soporte **WebGL** (y opcionalmente **WebXR**).

### Pasos

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd <carpeta-del-proyecto>
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación quedará disponible en `http://localhost:3000`.

### Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el entorno de desarrollo con Vite en el puerto `3000` |
| `npm run build` | Genera la compilación optimizada de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la compilación de producción |
| `npm run lint` | Ejecuta la verificación estricta de tipos con TypeScript (`tsc --noEmit`) |

---

## Seguridad y arquitectura sin claves expuestas

- Este repositorio **no contiene claves de API, tokens ni credenciales** en el código fuente ni en la documentación.
- En la versión `v1`, el asistente de IA educativo, los ejercicios prácticos y la validación del formulario de contacto funcionan en modo local para ofrecer una demostración segura y reproducible.
- El archivo `.env.example` documenta únicamente nombres de variables de referencia para futuras integraciones en servidor, manteniendo cualquier secreto fuera del cliente y del control de versiones.

---

## Contribuir
1. Abrir un issue describiendo la propuesta.
2. Crear un fork y enviar un pull request con tests y descripción clara.

## Licencia
Licencia del proyecto (ej.: MIT). Añadir archivo LICENSE en el repositorio.

## Autor

### 👨‍💻 **Iván Bazaga**

🚀 Desarrollador Frontend especializado en Angular y ecosistemas 

Estudiante Intermedio con pasión por crear aplicaciones web modernas y eficientes. Este proyecto representa la aplicación práctica de conceptos avanzados.

### ☎️ Información de Contacto

| Plataforma | Enlace | Descripción |
|------------|--------|-------------|
| GitHub | [@IvBanzaga](https://github.com/IvBanzaga/) | Repositorios y proyectos de código |
| LinkedIn | [Iván Bazaga](https://www.linkedin.com/in/ivan-bazaga-gonzalez/) | Perfil profesional y networking |
| Email | [ivan.cpweb@gmail.com](mailto:ivan.cpweb@gmail.com) | Contacto directo para oportunidades |
| Portfolio | [Ivandevs.netlify.app](https://ivandevs.netlify.app/) | Showcase de proyectos y skills |
| Proyecto | [Creamiproyecto.com](https://creamiproyecto.com/) | Showcase de proyectos y skills |

### 🧰 Stack Tecnológico de Especialización

```text
Frontend: Java SprinBoot • Astro • Angular 20 • TypeScript • RxJS • Bootstrap 5 • HTML5 • CSS3
Tools: Angular CLI • Git • VS Code • Prettier • Jasmine • Karma
Learning: NgRx • PWA • Node.js • Express • Mysql •  Oracle
```
