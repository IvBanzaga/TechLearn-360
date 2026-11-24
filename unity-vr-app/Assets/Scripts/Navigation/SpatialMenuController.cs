using UnityEngine;
using TMPro;
using TechLearn360.VR.Core;

namespace TechLearn360.VR.Navigation
{
    /// <summary>
    /// Menú espacial principal del Aula TechLearn 360.
    /// Adapta suavemente su orientación a la posición del usuario para mantener la legibilidad.
    /// </summary>
    public class SpatialMenuController : MonoBehaviour
    {
        [Header("Referencias")]
        [SerializeField] private ClassroomSceneManager sceneManager;
        [SerializeField] private VRAccessibilityAndComfort comfortController;
        [SerializeField] private Transform userHeadTransform;
        [SerializeField] private TMP_Text welcomeTitleText;

        [Header("Ajuste ergonómico")]
        [SerializeField] private float comfortableDistanceMeters = 2.1f;
        [SerializeField] private float verticalOffsetMeters = -0.1f;
        [SerializeField] private bool alignOnEnable = true;

        private const string WelcomeHeadline = "Bienvenido a tu aula tecnológica virtual.";

        private void OnEnable()
        {
            if (welcomeTitleText != null)
            {
                welcomeTitleText.text = WelcomeHeadline;
            }

            if (alignOnEnable)
            {
                AlignToUserView();
            }
        }

        public void AlignToUserView()
        {
            if (userHeadTransform == null)
            {
                return;
            }

            Vector3 flatForward = userHeadTransform.forward;
            flatForward.y = 0f;
            if (flatForward.sqrMagnitude < 0.001f)
            {
                flatForward = Vector3.forward;
            }
            flatForward.Normalize();

            Vector3 targetPos = userHeadTransform.position + flatForward * comfortableDistanceMeters;
            targetPos.y = userHeadTransform.position.y + verticalOffsetMeters;

            transform.position = targetPos;
            transform.rotation = Quaternion.LookRotation(flatForward, Vector3.up);
        }

        public void SelectWebDevelopment()
        {
            comfortController?.ShowSubtitle("Accediendo a Desarrollo web en 3D.");
            sceneManager?.OpenZone(ClassroomZone.WebDevelopment3D);
        }

        public void SelectArtificialIntelligence()
        {
            comfortController?.ShowSubtitle("Accediendo a la zona interactiva de Inteligencia artificial.");
            sceneManager?.OpenZone(ClassroomZone.ArtificialIntelligence);
        }

        public void SelectCybersecurity()
        {
            comfortController?.ShowSubtitle("Accediendo a la simulación educativa de Ciberseguridad.");
            sceneManager?.OpenZone(ClassroomZone.CybersecurityLab);
        }

        public void SelectExplorer3D()
        {
            comfortController?.ShowSubtitle("Accediendo al espacio de Exploración 3D.");
            sceneManager?.OpenZone(ClassroomZone.ModelExplorer3D);
        }

        public void SelectMyLearning()
        {
            comfortController?.ShowSubtitle("Consultando tu progreso local de aprendizaje.");
            sceneManager?.OpenZone(ClassroomZone.MyLearning);
        }

        public void SelectSettings()
        {
            comfortController?.ShowSubtitle("Abriendo configuración de comodidad y accesibilidad.");
            sceneManager?.OpenZone(ClassroomZone.Settings);
        }
    }
}
