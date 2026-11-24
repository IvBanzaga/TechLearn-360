using System;
using System.Collections;
using UnityEngine;

namespace TechLearn360.VR.Core
{
    public enum ClassroomZone
    {
        MainMenu,
        WebDevelopment3D,
        ArtificialIntelligence,
        CybersecurityLab,
        ModelExplorer3D,
        MyLearning,
        Settings
    }

    /// <summary>
    /// Gestiona las zonas del Aula TechLearn 360 con carga progresiva
    /// y retorno seguro al menú principal sin movimientos bruscos de cámara.
    /// </summary>
    public class ClassroomSceneManager : MonoBehaviour
    {
        [Header("Zonas del Aula TechLearn 360")]
        [SerializeField] private GameObject mainMenuZone;
        [SerializeField] private GameObject webDevZone;
        [SerializeField] private GameObject aiZone;
        [SerializeField] private GameObject cybersecurityZone;
        [SerializeField] private GameObject explorer3DZone;
        [SerializeField] private GameObject myLearningZone;
        [SerializeField] private GameObject settingsZone;

        [Header("Transición cómoda (anti-mareo)")]
        [SerializeField] private CanvasGroup comfortFadeOverlay;
        [SerializeField] private float fadeDurationSeconds = 0.25f;

        public ClassroomZone CurrentZone { get; private set; } = ClassroomZone.MainMenu;
        public event Action<ClassroomZone> OnZoneChanged;

        private bool _isTransitioning;

        private void Start()
        {
            ActivateZoneImmediate(ClassroomZone.MainMenu);
        }

        public void OpenZone(ClassroomZone targetZone)
        {
            if (_isTransitioning || targetZone == CurrentZone)
            {
                return;
            }

            StartCoroutine(TransitionToZoneRoutine(targetZone));
        }

        public void ReturnToMainMenu()
        {
            OpenZone(ClassroomZone.MainMenu);
        }

        private IEnumerator TransitionToZoneRoutine(ClassroomZone targetZone)
        {
            _isTransitioning = true;

            // Fundido breve para evitar saltos bruscos de escena en VR
            yield return FadeOverlay(0f, 1f);

            ActivateZoneImmediate(targetZone);

            // Pequeña espera de un frame para estabilizar la activación progresiva
            yield return null;

            yield return FadeOverlay(1f, 0f);
            _isTransitioning = false;
        }

        private void ActivateZoneImmediate(ClassroomZone zone)
        {
            SetSafeActive(mainMenuZone, zone == ClassroomZone.MainMenu);
            SetSafeActive(webDevZone, zone == ClassroomZone.WebDevelopment3D);
            SetSafeActive(aiZone, zone == ClassroomZone.ArtificialIntelligence);
            SetSafeActive(cybersecurityZone, zone == ClassroomZone.CybersecurityLab);
            SetSafeActive(explorer3DZone, zone == ClassroomZone.ModelExplorer3D);
            SetSafeActive(myLearningZone, zone == ClassroomZone.MyLearning);
            SetSafeActive(settingsZone, zone == ClassroomZone.Settings);

            CurrentZone = zone;
            OnZoneChanged?.Invoke(zone);
        }

        private IEnumerator FadeOverlay(float fromAlpha, float toAlpha)
        {
            if (comfortFadeOverlay == null || fadeDurationSeconds <= 0f)
            {
                yield break;
            }

            float elapsed = 0f;
            while (elapsed < fadeDurationSeconds)
            {
                elapsed += Time.deltaTime;
                comfortFadeOverlay.alpha = Mathf.Lerp(fromAlpha, toAlpha, elapsed / fadeDurationSeconds);
                yield return null;
            }

            comfortFadeOverlay.alpha = toAlpha;
        }

        private static void SetSafeActive(GameObject target, bool isActive)
        {
            if (target != null && target.activeSelf != isActive)
            {
                target.SetActive(isActive);
            }
        }
    }
}
