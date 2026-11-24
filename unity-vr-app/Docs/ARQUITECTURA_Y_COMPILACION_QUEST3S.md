# Arquitectura, Optimización y Compilación para Meta Quest 3S

## 1. Jerarquía recomendada de la escena `AulaTechLearn360.unity`

```text
AulaTechLearn360
├── XR Interaction Manager
├── XR Origin (XR Rig)
│   ├── Camera Offset
│   │   ├── Main Camera (con FadeOverlay Canvas para transiciones suaves)
│   │   ├── Left Controller (Ray Interactor + Direct Interactor + Teleport Interactor)
│   │   ├── Right Controller (Ray Interactor + Direct Interactor + Snap Turn)
│   │   └── Hand Tracking Interactors (opcional cuando el SDK y ajuste estén activos)
├── Aula_Entorno_Base (Static Lightmapped)
│   ├── Suelo_Teletransporte (TeleportationArea)
│   ├── Estructura_Sala_Circular (Materiales Azul Marino #0B162C y Blanco Mate)
│   └── Iluminacion_Horneada (Baked Lightmaps + Reflection Probe)
├── Managers
│   ├── ClassroomSceneManager
│   ├── VRAccessibilityAndComfort
│   └── LearningProgressService
├── HUD_Subtitulos_Accesibles (World Space Canvas ligero)
└── Zonas_Experiencias (activación progresiva una a la vez)
    ├── Zona_MenuPrincipal (SpatialMenuController)
    ├── Zona_DesarrolloWeb3D (WebDev3DExperience)
    ├── Zona_InteligenciaArtificial (AIInteractiveExperience)
    ├── Zona_Ciberseguridad (CybersecurityPhishingLab)
    ├── Zona_Exploracion3D (ModelExplorer3DExperience)
    ├── Zona_MiAprendizaje
    └── Zona_Configuracion
```

## 2. Configuración obligatoria de OpenXR y Meta XR SDK

1. **Proveedor XR**: Usar exclusivamente **Unity OpenXR Plugin** (`com.unity.xr.openxr`). Evitar proveedores legacy u obsoletos.
2. **Meta XR All-in-One SDK**: Consultar la guía oficial de Meta Developers para instalar la versión compatible con Unity 6 y activar el grupo de características **Meta Quest Support**.
3. **Mandos y manos**:
   - Activar el perfil **Meta Quest Touch Plus / Touch Pro** para interacción mediante rayo y agarre (`XRGrabInteractable`).
   - Habilitar **XR Hands** de forma opcional para interacción con seguimiento de manos cuando el usuario no use mandos.

## 3. Rendimiento para ejecución autónoma en Meta Quest 3S

- **Geometría**: Priorizar mallas low-poly y mid-poly optimizadas (mantener el presupuesto de triángulos equilibrado y activar **GPU Instancing** y **Static Batching** en el mobiliario del aula).
- **Iluminación**: Utilizar iluminación horneada (Baked Global Illumination) con URP Forward Renderer, evitando múltiples luces dinámicas con sombras en tiempo real.
- **Texturas y UI**: Comprimir texturas en **ASTC** y emplear TextMeshPro con tamaños de fuente legibles a 1.8 m – 2.4 m de distancia.
- **Frecuencia estable**: Configurar la tasa objetivo a 72 Hz o 90 Hz según perfilado en Meta Quest Developer Hub y activar **Fixed Foveated Rendering** mediante Meta XR SDK.
- **Carga progresiva**: Mantener inactivas las zonas que no están en uso desde `ClassroomSceneManager`.

## 4. Comodidad y prevención de mareo

- Teletransporte sobre áreas delimitadas y giro por pasos (Snap Turn de 30°).
- Sin movimientos forzados de cámara ni aceleraciones bruscas.
- Botón dedicado de retorno al menú principal siempre visible y accesible.
- Selector de postura **Sentado / De pie** y acción **Recentrar vista** en el panel de Configuración.

## 5. Compilación e instalación del APK

1. Conecta el visor Meta Quest 3S en modo desarrollador por USB-C.
2. En Unity: `File → Build Profiles → Android → Build` para generar `TechLearn360VR_Quest3S.apk`.
3. Instala el APK con **Meta Quest Developer Hub** o mediante terminal:
   ```bash
   adb install -r TechLearn360VR_Quest3S.apk
   ```
4. En el visor, abre **Biblioteca → Orígenes desconocidos → TechLearn 360 VR**.

> **Aviso importante**: Los scripts y configuraciones han sido estructurados para Unity 6 y OpenXR, pero aún no se ha ejecutado una prueba física en hardware Meta Quest 3S.
