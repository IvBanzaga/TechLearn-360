using System;
using System.Collections.Generic;
using System.IO;
using UnityEngine;

namespace TechLearn360.VR.Data
{
    [Serializable]
    public class ActivityRecord
    {
        public string activityId;
        public string moduleName;
        public bool completed;
        public string completedAtIso;
    }

    [Serializable]
    public class LearningProfileSnapshot
    {
        public string userDisplayName = "Usuario de demostración (local)";
        public bool isDemoLocalMode = true;
        public List<ActivityRecord> records = new List<ActivityRecord>();
    }

    /// <summary>
    /// Contrato desacoplado para conectar posteriormente con la API segura
    /// de la plataforma web TechLearn 360 (autenticación, cursos e historial).
    /// </summary>
    public interface ILearningDataRepository
    {
        LearningProfileSnapshot LoadProfile();
        void SaveProfile(LearningProfileSnapshot snapshot);
    }

    /// <summary>
    /// Almacenamiento local JSON utilizado en la primera versión sin backend.
    /// </summary>
    public class LocalDemoLearningRepository : ILearningDataRepository
    {
        private readonly string _filePath;

        public LocalDemoLearningRepository()
        {
            _filePath = Path.Combine(Application.persistentDataPath, "techlearn360_demo_progress.json");
        }

        public LearningProfileSnapshot LoadProfile()
        {
            if (!File.Exists(_filePath))
            {
                return new LearningProfileSnapshot();
            }

            try
            {
                string json = File.ReadAllText(_filePath);
                return JsonUtility.FromJson<LearningProfileSnapshot>(json) ?? new LearningProfileSnapshot();
            }
            catch
            {
                return new LearningProfileSnapshot();
            }
        }

        public void SaveProfile(LearningProfileSnapshot snapshot)
        {
            string json = JsonUtility.ToJson(snapshot, true);
            File.WriteAllText(_filePath, json);
        }
    }

    public class LearningProgressService : MonoBehaviour
    {
        private ILearningDataRepository _repository;
        private LearningProfileSnapshot _snapshot;

        public LearningProfileSnapshot CurrentSnapshot => _snapshot;

        private void Awake()
        {
            _repository = new LocalDemoLearningRepository();
            _snapshot = _repository.LoadProfile();
        }

        public void ConfigureRemoteRepository(ILearningDataRepository remoteRepository)
        {
            if (remoteRepository != null)
            {
                _repository = remoteRepository;
                _snapshot = _repository.LoadProfile();
            }
        }

        public void RecordActivityCompletion(string activityId, string moduleName, bool completed)
        {
            ActivityRecord existing = _snapshot.records.Find(r => r.activityId == activityId);
            if (existing != null)
            {
                existing.completed = completed;
                existing.completedAtIso = DateTime.UtcNow.ToString("o");
            }
            else
            {
                _snapshot.records.Add(new ActivityRecord
                {
                    activityId = activityId,
                    moduleName = moduleName,
                    completed = completed,
                    completedAtIso = DateTime.UtcNow.ToString("o")
                });
            }

            _repository.SaveProfile(_snapshot);
        }
    }
}
