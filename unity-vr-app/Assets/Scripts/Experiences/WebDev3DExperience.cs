using System;
using System.Collections.Generic;
using UnityEngine;
using TMPro;
using TechLearn360.VR.Core;
using TechLearn360.VR.Data;

namespace TechLearn360.VR.Experiences
{
    public enum WebComponentType
    {
        Header,
        NavigationMenu,
        MainContent,
        Footer
    }

    [Serializable]
    public class WebLayerBlock
    {
        public WebComponentType componentType;
        public string displayName;
        public string htmlTag;
        [TextArea(2, 4)] public string educationalExplanation;
        public GameObject blockVisual;
    }

    /// <summary>
    /// Primera experiencia VR: Desarrollo web en 3D.
    /// Permite observar, seleccionar, activar/desactivar capas de una página web
    /// y completar una actividad de identificación de componentes.
    /// </summary>
    public class WebDev3DExperience : MonoBehaviour
    {
        [Header("Capas tridimensionales de la web")]
        [SerializeField] private List<WebLayerBlock> webLayers = new List<WebLayerBlock>();

        [Header("Panel explicativo espacial")]
        [SerializeField] private TMP_Text selectedTitleLabel;
        [SerializeField] private TMP_Text selectedExplanationLabel;
        [SerializeField] private TMP_Text quizPromptLabel;
        [SerializeField] private TMP_Text quizFeedbackLabel;

        [Header("Servicios")]
        [SerializeField] private VRAccessibilityAndComfort comfortController;
        [SerializeField] private LearningProgressService progressService;

        private bool _quizActive;
        private WebComponentType _targetQuizComponent = WebComponentType.NavigationMenu;

        public void SelectComponent(int componentIndex)
        {
            if (componentIndex < 0 || componentIndex >= webLayers.Count)
            {
                return;
            }

            WebLayerBlock layer = webLayers[componentIndex];

            if (_quizActive)
            {
                EvaluateQuizSelection(layer);
                return;
            }

            if (selectedTitleLabel != null)
            {
                selectedTitleLabel.text = $"{layer.displayName} ({layer.htmlTag})";
            }

            if (selectedExplanationLabel != null)
            {
                selectedExplanationLabel.text = layer.educationalExplanation;
            }

            comfortController?.ShowSubtitle($"{layer.displayName}: {layer.educationalExplanation}");
        }

        public void ToggleComponentVisibility(int componentIndex)
        {
            if (componentIndex < 0 || componentIndex >= webLayers.Count)
            {
                return;
            }

            WebLayerBlock layer = webLayers[componentIndex];
            if (layer.blockVisual != null)
            {
                bool nextState = !layer.blockVisual.activeSelf;
                layer.blockVisual.SetActive(nextState);
                string statusText = nextState ? "activado" : "desactivado";
                comfortController?.ShowSubtitle($"Elemento {layer.displayName} {statusText} en la maqueta 3D.");
            }
        }

        public void StartIdentificationQuiz()
        {
            _quizActive = true;
            _targetQuizComponent = WebComponentType.NavigationMenu;

            if (quizPromptLabel != null)
            {
                quizPromptLabel.text = "Actividad: Selecciona con tu puntero el bloque que agrupa los enlaces para desplazarse por el sitio web.";
            }

            if (quizFeedbackLabel != null)
            {
                quizFeedbackLabel.text = "Apunta a uno de los bloques 3D y pulsa el gatillo.";
            }
        }

        private void EvaluateQuizSelection(WebLayerBlock selected)
        {
            if (selected.componentType == _targetQuizComponent)
            {
                _quizActive = false;
                string successMessage = $"Correcto: {selected.displayName} ({selected.htmlTag}) organiza la navegación principal.";
                if (quizFeedbackLabel != null)
                {
                    quizFeedbackLabel.text = successMessage;
                }
                comfortController?.ShowSubtitle(successMessage);
                progressService?.RecordActivityCompletion("webdev_3d_identificacion", "Desarrollo web en 3D", true);
            }
            else
            {
                string retryMessage = $"Has seleccionado {selected.displayName}. Revisa qué bloque contiene los enlaces principales de navegación.";
                if (quizFeedbackLabel != null)
                {
                    quizFeedbackLabel.text = retryMessage;
                }
                comfortController?.ShowSubtitle(retryMessage);
            }
        }
    }
}
