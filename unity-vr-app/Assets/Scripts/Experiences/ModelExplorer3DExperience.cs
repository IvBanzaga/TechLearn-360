using System;
using System.Collections.Generic;
using UnityEngine;
using TMPro;
using TechLearn360.VR.Core;
using TechLearn360.VR.Data;

namespace TechLearn360.VR.Experiences
{
    [Serializable]
    public class ExplorableModelEntry
    {
        public string modelId;
        public string displayName;
        [TextArea(2, 4)] public string description;
        public GameObject modelRoot;
    }

    /// <summary>
    /// Cuarta experiencia VR: Exploración 3D.
    /// Permite alternar entre modelos optimizados (PC, móvil, red, interfaz),
    /// rotar, acercar/alejar y consultar puntos de interacción.
    /// </summary>
    public class ModelExplorer3DExperience : MonoBehaviour
    {
        [Header("Catálogo de modelos 3D optimizados")]
        [SerializeField] private List<ExplorableModelEntry> models = new List<ExplorableModelEntry>();
        [SerializeField] private Transform pedestalTransform;

        [Header("Límites de escala ergonómica")]
        [SerializeField] private float minScale = 0.65f;
        [SerializeField] private float maxScale = 1.65f;
        [SerializeField] private float scaleStep = 0.15f;
        [SerializeField] private float rotateStepDegrees = 30f;

        [Header("Etiquetas explicativas")]
        [SerializeField] private TMP_Text modelTitleLabel;
        [SerializeField] private TMP_Text modelDescriptionLabel;
        [SerializeField] private TMP_Text hotspotDetailLabel;

        [Header("Servicios")]
        [SerializeField] private VRAccessibilityAndComfort comfortController;
        [SerializeField] private LearningProgressService progressService;

        private int _activeIndex;

        private void Start()
        {
            SelectModel(0);
        }

        public void SelectModel(int index)
        {
            if (models.Count == 0 || index < 0 || index >= models.Count)
            {
                return;
            }

            _activeIndex = index;

            for (int i = 0; i < models.Count; i++)
            {
                if (models[i].modelRoot != null)
                {
                    models[i].modelRoot.SetActive(i == _activeIndex);
                }
            }

            ExplorableModelEntry current = models[_activeIndex];
            if (modelTitleLabel != null) modelTitleLabel.text = current.displayName;
            if (modelDescriptionLabel != null) modelDescriptionLabel.text = current.description;
            if (hotspotDetailLabel != null) hotspotDetailLabel.text = "Selecciona un punto interactivo del modelo para leer su explicación.";

            ResetTransform();
            comfortController?.ShowSubtitle($"Modelo cargado: {current.displayName}.");
            progressService?.RecordActivityCompletion($"exploracion_{current.modelId}", "Exploración 3D", true);
        }

        public void RotateModel(float direction)
        {
            if (pedestalTransform != null)
            {
                pedestalTransform.Rotate(Vector3.up, direction * rotateStepDegrees, Space.Self);
            }
        }

        public void AdjustZoom(float direction)
        {
            if (pedestalTransform == null) return;

            float nextScale = Mathf.Clamp(pedestalTransform.localScale.x + direction * scaleStep, minScale, maxScale);
            pedestalTransform.localScale = Vector3.one * nextScale;
        }

        public void ResetTransform()
        {
            if (pedestalTransform == null) return;
            pedestalTransform.localRotation = Quaternion.identity;
            pedestalTransform.localScale = Vector3.one;
        }

        public void SelectHotspot(string title, string detail)
        {
            string formatted = $"{title}: {detail}";
            if (hotspotDetailLabel != null)
            {
                hotspotDetailLabel.text = formatted;
            }
            comfortController?.ShowSubtitle(formatted);
        }
    }
}
