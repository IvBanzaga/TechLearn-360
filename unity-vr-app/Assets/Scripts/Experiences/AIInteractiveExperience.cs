using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using UnityEngine;
using TMPro;
using TechLearn360.VR.Core;
using TechLearn360.VR.Data;

namespace TechLearn360.VR.Experiences
{
    public interface IAIProviderService
    {
        Task<string> RequestExplanationAsync(string promptText);
    }

    /// <summary>
    /// Implementación local con respuestas predefinidas para la primera versión.
    /// No incorpora claves API ni realiza llamadas directas inseguras desde el visor.
    /// </summary>
    public class LocalDemoAIProvider : IAIProviderService
    {
        private readonly Dictionary<string, string> _predefinedResponses = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            {
                "vago",
                "Una red informática conecta dispositivos para compartir datos mediante cable o Wi-Fi."
            },
            {
                "estructurado",
                "El router conecta la oficina con internet y asigna direcciones IP. El switch reparte la conexión por cable entre varios equipos locales."
            },
            {
                "accesibilidad",
                "Usa un único bloque <main>, añade texto alternativo descriptivo en imágenes y asegura contraste suficiente en botones."
            }
        };

        public Task<string> RequestExplanationAsync(string promptKey)
        {
            if (_predefinedResponses.TryGetValue(promptKey, out string response))
            {
                return Task.FromResult(response);
            }

            return Task.FromResult("Respuesta simulada localmente: define objetivo, nivel y formato para mejorar tus instrucciones.");
        }
    }

    /// <summary>
    /// Segunda experiencia VR: Inteligencia artificial.
    /// Muestra un modelo visual de nodos, ejemplos de prompts, respuestas simuladas
    /// y ejercicios para distinguir instrucciones adecuadas.
    /// </summary>
    public class AIInteractiveExperience : MonoBehaviour
    {
        [Header("Representación visual del modelo IA")]
        [SerializeField] private Transform neuralVisualRoot;
        [SerializeField] private float idleRotationSpeed = 12f;

        [Header("Paneles espaciales")]
        [SerializeField] private TMP_Text promptPreviewLabel;
        [SerializeField] private TMP_Text aiResponseLabel;
        [SerializeField] private TMP_Text evaluationFeedbackLabel;

        [Header("Servicios")]
        [SerializeField] private VRAccessibilityAndComfort comfortController;
        [SerializeField] private LearningProgressService progressService;

        // Preparado para inyectar un cliente HTTP autenticado hacia el backend seguro de TechLearn 360.
        private IAIProviderService _aiProvider;

        private void Awake()
        {
            _aiProvider = new LocalDemoAIProvider();
        }

        private void Update()
        {
            if (neuralVisualRoot != null)
            {
                neuralVisualRoot.Rotate(Vector3.up, idleRotationSpeed * Time.deltaTime, Space.Self);
            }
        }

        public void ConfigureRemoteProvider(IAIProviderService remoteBackendProvider)
        {
            if (remoteBackendProvider != null)
            {
                _aiProvider = remoteBackendProvider;
            }
        }

        public async void RunDemoPrompt(string promptKey, string visiblePromptText)
        {
            if (promptPreviewLabel != null)
            {
                promptPreviewLabel.text = visiblePromptText;
            }

            string answer = await _aiProvider.RequestExplanationAsync(promptKey);
            if (aiResponseLabel != null)
            {
                aiResponseLabel.text = answer;
            }

            comfortController?.ShowSubtitle("Respuesta generada en modo demostración local.");
        }

        public void EvaluatePromptChoice(bool isWellStructuredPrompt)
        {
            string message = isWellStructuredPrompt
                ? "Correcto: una buena instrucción incluye contexto, objetivo claro y formato esperado."
                : "Mejorable: la instrucción es demasiado genérica y no indica nivel ni contexto.";

            if (evaluationFeedbackLabel != null)
            {
                evaluationFeedbackLabel.text = message;
            }

            comfortController?.ShowSubtitle(message);

            if (isWellStructuredPrompt)
            {
                progressService?.RecordActivityCompletion("ia_prompt_adecuado", "Inteligencia artificial", true);
            }
        }
    }
}
