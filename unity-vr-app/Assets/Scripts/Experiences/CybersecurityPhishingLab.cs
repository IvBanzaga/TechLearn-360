using System.Collections.Generic;
using UnityEngine;
using TMPro;
using TechLearn360.VR.Core;
using TechLearn360.VR.Data;

namespace TechLearn360.VR.Experiences
{
    /// <summary>
    /// Tercera experiencia VR: Ciberseguridad.
    /// Simulación exclusivamente educativa con datos ficticios para reconocer
    /// señales de phishing y seleccionar medidas de protección adecuadas.
    /// </summary>
    public class CybersecurityPhishingLab : MonoBehaviour
    {
        [Header("Panel de simulación")]
        [SerializeField] private TMP_Text feedbackLabel;
        [SerializeField] private TMP_Text cluesCounterLabel;

        [Header("Servicios")]
        [SerializeField] private VRAccessibilityAndComfort comfortController;
        [SerializeField] private LearningProgressService progressService;

        private readonly HashSet<string> _inspectedClues = new HashSet<string>();
        private const int TotalClues = 4;

        public void InspectClue(string clueId, string explanation)
        {
            _inspectedClues.Add(clueId);

            if (feedbackLabel != null)
            {
                feedbackLabel.text = explanation;
            }

            if (cluesCounterLabel != null)
            {
                cluesCounterLabel.text = $"Señales identificadas: {_inspectedClues.Count} / {TotalClues}";
            }

            comfortController?.ShowSubtitle(explanation);
        }

        public void SelectProtectionMeasure(bool isRecommended, string feedbackMessage)
        {
            if (feedbackLabel != null)
            {
                feedbackLabel.text = feedbackMessage;
            }

            comfortController?.ShowSubtitle(feedbackMessage);

            if (isRecommended)
            {
                progressService?.RecordActivityCompletion("ciberseguridad_phishing", "Ciberseguridad", true);
            }
        }

        public void ResetSimulation()
        {
            _inspectedClues.Clear();
            if (cluesCounterLabel != null)
            {
                cluesCounterLabel.text = $"Señales identificadas: 0 / {TotalClues}";
            }
            if (feedbackLabel != null)
            {
                feedbackLabel.text = "Inspecciona el remitente, la urgencia y el enlace ficticio antes de decidir cómo actuar.";
            }
        }
    }
}
