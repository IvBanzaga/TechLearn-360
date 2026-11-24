# TechLearn 360 VR — Aplicación autónoma para Meta Quest 3S

**Nombre de la aplicación:** TechLearn 360 VR  
**Concepto:** Aula tecnológica inmersiva (Aula TechLearn 360)  
**Plataforma objetivo:** Meta Quest 3S (Android ARM64, ejecución autónoma sin PC)  
**Motor y SDK recomendados:** Unity 6 (6000.x LTS) + OpenXR Plugin + XR Interaction Toolkit + Meta XR All-in-One SDK

> **Nota de estado y transparencia:** Este repositorio entrega la estructura organizada del proyecto Unity, los scripts C#, el diseño de interacción, la configuración recomendada para OpenXR/Android y la documentación de compilación. **Esta aplicación no ha sido compilada ni probada físicamente todavía en un dispositivo Meta Quest 3S real**; requiere abrir el proyecto en Unity 6 con el módulo Android Build Support instalado para generar y validar el archivo APK.

---

## 1. Estructura del proyecto

```text
unity-vr-app/
├── Assets/
│   ├── Scenes/
│   │   └── AulaTechLearn360.unity          # Escena principal (crear siguiendo Docs/ARQUITECTURA_Y_COMPILACION_QUEST3S.md)
│   ├── Scripts/
│   │   ├── Core/
│   │   │   ├── ClassroomSceneManager.cs    # Gestión de zonas del aula y retorno al menú principal
│   │   │   └── VRAccessibilityAndComfort.cs # Modo sentado/de pie, recentrado, teletransporte y subtítulos
│   │   ├── Navigation/
│   │   │   └── SpatialMenuController.cs    # Pantalla de bienvenida y 6 estaciones 3D interactivas
│   │   ├── Experiences/
│   │   │   ├── WebDev3DExperience.cs       # Estructura web en 3D (cabecera, menú, contenido, pie) y quiz
│   │   │   ├── AIInteractiveExperience.cs  # Modelo visual IA, prompts, respuestas locales y contrato API futuro
│   │   │   ├── CybersecurityPhishingLab.cs # Simulador educativo controlado de phishing con datos ficticios
│   │   │   └── ModelExplorer3DExperience.cs # Inspección 3D (PC, móvil, red, interfaz) con agarre y rotación
│   │   └── Data/
│   │       └── LearningProgressService.cs  # Separación entre datos locales de demo y futura API segura
│   ├── Materials/                          # Paleta corporativa: Azul marino, azul eléctrico, turquesa y morado IA
│   ├── Prefabs/                            # Paneles espaciales legibles, estaciones 3D y modelos low/mid-poly
│   └── Audio/                              # Efectos suaves de confirmación (con subtítulos sincronizados)
├── Packages/
│   └── manifest.json                       # Dependencias OpenXR y XR Interaction Toolkit (sin SDKs obsoletos)
└── Docs/
    └── ARQUITECTURA_Y_COMPILACION_QUEST3S.md
```

---

## 2. Requisitos previos

1. **Unity Hub** y **Unity 6 (6000.0 LTS o superior vigente)** con el módulo **Android Build Support** (SDK, NDK y OpenJDK incluidos).
2. Consultar la documentación oficial vigente de Meta Developers antes de fijar la versión exacta de **Meta XR All-in-One SDK** (`com.meta.xr.sdk.all`) desde Unity Asset Store o Scoped Registry oficial de Meta.
3. Un cable USB-C de datos y **Meta Quest Developer Hub (MQDH)** o **ADB** para desplegar el APK en Meta Quest 3S con el modo desarrollador activado.

---

## 3. Pasos rápidos para compilar el APK

1. Abre la carpeta `unity-vr-app` desde Unity Hub con **Unity 6**.
2. En **File → Build Profiles**, cambia la plataforma activa a **Android**.
3. En **Project Settings → XR Plug-in Management → Android**:
   - Activa **OpenXR** (no utilizar proveedores obsoletos).
   - Añade los perfiles de interacción **Meta Quest Touch Pro / Touch Plus Controller Profile** y **Hand Tracking Subsystem** (opcional).
   - Activa la característica **Meta Quest Support** dentro de OpenXR Feature Groups.
4. En **Project Settings → Player → Android**:
   - Scripting Backend: **IL2CPP**
   - Target Architectures: marcar solo **ARM64**
   - Minimum API Level: **Android 12 (API 32)** o la versión mínima indicada en la documentación oficial actual de Meta Quest OS.
   - Color Space: **Linear** · Graphics API: **Vulkan** (recomendado para Quest 3S).
5. Construye la escena `AulaTechLearn360.unity` asignando los scripts de `Assets/Scripts/` según la guía detallada en `Docs/ARQUITECTURA_Y_COMPILACION_QUEST3S.md`.
6. Pulsa **Build** para generar `TechLearn360VR_Quest3S.apk` e instálalo en Meta Quest 3S mediante `adb install -r TechLearn360VR_Quest3S.apk` o Meta Quest Developer Hub.

---

## 4. Seguridad e integración futura

- Ningún script incorpora claves API, tokens ni credenciales.
- `AIInteractiveExperience.cs` utiliza respuestas locales predefinidas mediante `LocalDemoAIProvider` y expone la interfaz `IAIProviderService` para conectar un backend seguro de TechLearn 360 en futuras versiones.
- `LearningProgressService.cs` separa los datos de demostración locales (`LocalDemoLearningRepository`) del futuro repositorio remoto autenticado (`ILearningDataRepository`).
