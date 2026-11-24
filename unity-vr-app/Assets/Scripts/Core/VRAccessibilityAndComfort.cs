using System.Collections.Generic;
using UnityEngine;
using UnityEngine.XR;
using Unity.XR.CoreUtils;
using TMPro;

namespace TechLearn360.VR.Core
{
    public enum PostureMode
    {
        Seated,
        Standing
    }

    /// <summary>
    /// Controla la accesibilidad y comodidad en Meta Quest 3S:
    /// modo sentado/de pie, recentrado de vista, subtítulos y teletransporte cómodo.
    /// </summary>
    public class VRAccessibilityAndComfort : MonoBehaviour
    {
        [Header("Referencias XR Origin")]
        [SerializeField] private XROrigin xrOrigin;
        [SerializeField] private float seatedCameraYOffset = 1.15f;
        [SerializeField] private float standingCameraYOffset = 0.0f;

        [Header("Comodidad y locomoción")]
        [SerializeField] private bool snapTurnEnabled = true;
        [SerializeField] private float snapTurnAngleDegrees = 30f;
        [SerializeField] private bool teleportationEnabled = true;
        [SerializeField] private bool handTrackingOptionalEnabled = true;

        [Header("Subtítulos accesibles")]
        [SerializeField] private bool subtitlesEnabled = true;
        [SerializeField] private GameObject subtitlePanel;
        [SerializeField] private TMP_Text subtitleLabel;

        public PostureMode CurrentPosture { get; private set; } = PostureMode.Seated;
        public bool SubtitlesEnabled => subtitlesEnabled;
        public bool SnapTurnEnabled => snapTurnEnabled;
        public float SnapTurnAngleDegrees => snapTurnAngleDegrees;
        public bool TeleportationEnabled => teleportationEnabled;
        public bool HandTrackingOptionalEnabled => handTrackingOptionalEnabled;

        private readonly List<XRInputSubsystem> _inputSubsystems = new List<XRInputSubsystem>();

        private void Start()
        {
            ApplyPosture(CurrentPosture);
            UpdateSubtitleVisibility();
        }

        public void SetSeatedMode()
        {
            ApplyPosture(PostureMode.Seated);
            ShowSubtitle("Modo sentado activado. Altura de la cámara ajustada para mayor comodidad.");
        }

        public void SetStandingMode()
        {
            ApplyPosture(PostureMode.Standing);
            ShowSubtitle("Modo de pie activado. Referencia de suelo aplicada.");
        }

        public void ApplyPosture(PostureMode mode)
        {
            CurrentPosture = mode;
            if (xrOrigin == null)
            {
                return;
            }

            if (mode == PostureMode.Seated)
            {
                xrOrigin.RequestedTrackingOriginMode = XROrigin.TrackingOriginMode.Device;
                xrOrigin.CameraYOffset = seatedCameraYOffset;
            }
            else
            {
                xrOrigin.RequestedTrackingOriginMode = XROrigin.TrackingOriginMode.Floor;
                xrOrigin.CameraYOffset = standingCameraYOffset;
            }
        }

        public void RecenterView()
        {
            SubsystemManager.GetSubsystems(_inputSubsystems);
            foreach (XRInputSubsystem subsystem in _inputSubsystems)
            {
                if (subsystem.running)
                {
                    subsystem.TryRecenter();
                }
            }

            ShowSubtitle("Vista recentrada frente al aula virtual.");
        }

        public void SetSubtitlesEnabled(bool enabled)
        {
            subtitlesEnabled = enabled;
            UpdateSubtitleVisibility();
        }

        public void SetSnapTurnEnabled(bool enabled)
        {
            snapTurnEnabled = enabled;
        }

        public void SetTeleportationEnabled(bool enabled)
        {
            teleportationEnabled = enabled;
        }

        public void ShowSubtitle(string message)
        {
            if (subtitleLabel != null)
            {
                subtitleLabel.text = message;
            }
            UpdateSubtitleVisibility();
        }

        private void UpdateSubtitleVisibility()
        {
            if (subtitlePanel != null)
            {
                subtitlePanel.SetActive(subtitlesEnabled && subtitleLabel != null && !string.IsNullOrEmpty(subtitleLabel.text));
            }
        }
    }
}
