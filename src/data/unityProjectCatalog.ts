export interface UnityFilePreview {
  id: string;
  path: string;
  category: 'Configuración' | 'Núcleo VR' | 'Experiencias' | 'Datos y API' | 'Documentación';
  summary: string;
  language: string;
  excerpt: string;
}

export const UNITY_PROJECT_FILES: UnityFilePreview[] = [
  {
    id: 'manifest',
    path: 'unity-vr-app/Packages/manifest.json',
    category: 'Configuración',
    summary: 'Dependencias modernas para Unity 6 con OpenXR, XR Interaction Toolkit y XR Hands (sin paquetes obsoletos).',
    language: 'json',
    excerpt: `{
  "dependencies": {
    "com.unity.feature.vr": "1.0.0",
    "com.unity.inputsystem": "1.11.2",
    "com.unity.render-pipelines.universal": "17.0.3",
    "com.unity.xr.hands": "1.5.0",
    "com.unity.xr.interaction.toolkit": "3.0.7",
    "com.unity.xr.management": "4.5.0",
    "com.unity.xr.openxr": "1.13.2"
  }
}`,
  },
  {
    id: 'scene-manager',
    path: 'unity-vr-app/Assets/Scripts/Core/ClassroomSceneManager.cs',
    category: 'Núcleo VR',
    summary: 'Gestiona la activación progresiva de cada zona del Aula TechLearn 360 y el retorno seguro al menú principal con fundido cómodo.',
    language: 'csharp',
    excerpt: `public enum ClassroomZone {
    MainMenu, WebDevelopment3D, ArtificialIntelligence,
    CybersecurityLab, ModelExplorer3D, MyLearning, Settings
}

public void OpenZone(ClassroomZone targetZone) {
    if (_isTransitioning || targetZone == CurrentZone) return;
    StartCoroutine(TransitionToZoneRoutine(targetZone));
}

public void ReturnToMainMenu() => OpenZone(ClassroomZone.MainMenu);`,
  },
  {
    id: 'comfort',
    path: 'unity-vr-app/Assets/Scripts/Core/VRAccessibilityAndComfort.cs',
    category: 'Núcleo VR',
    summary: 'Implementa postura Sentado/De pie, recentrado de vista (TryRecenter), giro por pasos, teletransporte y subtítulos accesibles.',
    language: 'csharp',
    excerpt: `public void ApplyPosture(PostureMode mode) {
    CurrentPosture = mode;
    if (mode == PostureMode.Seated) {
        xrOrigin.RequestedTrackingOriginMode = XROrigin.TrackingOriginMode.Device;
        xrOrigin.CameraYOffset = seatedCameraYOffset;
    } else {
        xrOrigin.RequestedTrackingOriginMode = XROrigin.TrackingOriginMode.Floor;
        xrOrigin.CameraYOffset = standingCameraYOffset;
    }
}

public void RecenterView() {
    SubsystemManager.GetSubsystems(_inputSubsystems);
    foreach (var subsystem in _inputSubsystems)
        if (subsystem.running) subsystem.TryRecenter();
}`,
  },
  {
    id: 'webdev',
    path: 'unity-vr-app/Assets/Scripts/Experiences/WebDev3DExperience.cs',
    category: 'Experiencias',
    summary: 'Visualización 3D de Cabecera, Menú, Contenido y Pie de página con activación/desactivación y actividad de identificación.',
    language: 'csharp',
    excerpt: `public void ToggleComponentVisibility(int componentIndex) {
    WebLayerBlock layer = webLayers[componentIndex];
    bool nextState = !layer.blockVisual.activeSelf;
    layer.blockVisual.SetActive(nextState);
    comfortController?.ShowSubtitle($"Elemento {layer.displayName} " +
        (nextState ? "activado" : "desactivado") + " en la maqueta 3D.");
}`,
  },
  {
    id: 'ai',
    path: 'unity-vr-app/Assets/Scripts/Experiences/AIInteractiveExperience.cs',
    category: 'Experiencias',
    summary: 'Respuestas locales predefinidas en v1 con contrato IAIProviderService listo para conectar una API segura en backend sin claves en el cliente.',
    language: 'csharp',
    excerpt: `public interface IAIProviderService {
    Task<string> RequestExplanationAsync(string promptText);
}

// Sin claves API embebidas en el APK: v1 usa LocalDemoAIProvider
// y permite inyectar un cliente HTTP hacia el backend de TechLearn 360.
public void ConfigureRemoteProvider(IAIProviderService remoteBackendProvider) {
    if (remoteBackendProvider != null) _aiProvider = remoteBackendProvider;
}`,
  },
  {
    id: 'cyber',
    path: 'unity-vr-app/Assets/Scripts/Experiences/CybersecurityPhishingLab.cs',
    category: 'Experiencias',
    summary: 'Simulador educativo controlado con datos 100% ficticios para detectar enlaces sospechosos, señales de phishing y medidas de protección.',
    language: 'csharp',
    excerpt: `public void InspectClue(string clueId, string explanation) {
    _inspectedClues.Add(clueId);
    feedbackLabel.text = explanation;
    cluesCounterLabel.text = $"Señales identificadas: {_inspectedClues.Count} / {TotalClues}";
    comfortController?.ShowSubtitle(explanation);
}`,
  },
  {
    id: 'explorer',
    path: 'unity-vr-app/Assets/Scripts/Experiences/ModelExplorer3DExperience.cs',
    category: 'Experiencias',
    summary: 'Exploración de modelos 3D optimizados (PC, móvil, red, interfaz) con rotación, zoom ergonómico y etiquetas interactivas.',
    language: 'csharp',
    excerpt: `public void AdjustZoom(float direction) {
    float nextScale = Mathf.Clamp(
        pedestalTransform.localScale.x + direction * scaleStep,
        minScale, maxScale
    );
    pedestalTransform.localScale = Vector3.one * nextScale;
}`,
  },
  {
    id: 'progress',
    path: 'unity-vr-app/Assets/Scripts/Data/LearningProgressService.cs',
    category: 'Datos y API',
    summary: 'Separa el guardado local de demostración (LocalDemoLearningRepository) de la futura sincronización autenticada con TechLearn 360.',
    language: 'csharp',
    excerpt: `public interface ILearningDataRepository {
    LearningProfileSnapshot LoadProfile();
    void SaveProfile(LearningProfileSnapshot snapshot);
}`,
  },
];

export const QUEST_BUILD_SPECS = [
  { label: 'Motor recomendado', value: 'Unity 6 (6000.x LTS) + C#' },
  { label: 'Proveedor XR', value: 'Unity OpenXR Plugin + Meta XR SDK' },
  { label: 'Compilación autónoma', value: 'Android · IL2CPP · ARM64 · Vulkan' },
  { label: 'Interacción', value: 'Meta Quest Touch + Ray/Grab + Hand Tracking opcional' },
  { label: 'Comodidad', value: 'Sentado / De pie · Recentración · Teletransporte · Subtítulos' },
  { label: 'Estado de pruebas físicas', value: 'Pendiente de prueba física en dispositivo Meta Quest 3S' },
];
