import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCode2, FolderTree, X, Play } from 'lucide-react';
import { QUEST_BUILD_SPECS, UNITY_PROJECT_FILES } from '../data/unityProjectCatalog';

interface UnityProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchWebPreview: () => void;
}

export function UnityProjectModal({
  isOpen,
  onClose,
  onLaunchWebPreview,
}: UnityProjectModalProps) {
  const [selectedFileId, setSelectedFileId] = useState(UNITY_PROJECT_FILES[0].id);

  if (!isOpen) return null;

  const activeFile =
    UNITY_PROJECT_FILES.find((item) => item.id === selectedFileId) ?? UNITY_PROJECT_FILES[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F1F]/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unity-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#0B162C] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-medium text-[#22D3EE]">
              Producto B · Aplicación independiente para Meta Quest 3S
            </p>
            <h2 id="unity-modal-title" className="mt-1 font-display text-2xl font-bold">
              Arquitectura y código fuente de TechLearn 360 VR
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar arquitectura VR"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-semibold">Transparencia sobre la compilación nativa: </span>
                El proyecto Unity 6 completo (carpeta <code className="font-mono text-xs">unity-vr-app/</code>)
                se entrega con su estructura, dependencias OpenXR, scripts C# de las 4 experiencias
                y guía de generación de APK para Meta Quest 3S. La compilación del binario APK y la
                prueba física en un dispositivo Meta Quest 3S requieren abrir dicha carpeta en
                Unity 6 con Android Build Support.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {QUEST_BUILD_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-slate-200 bg-[#F4F7FB] px-4 py-3"
              >
                <p className="text-xs font-medium text-slate-500">{spec.label}</p>
                <p className="mt-1 text-sm font-semibold text-[#0B162C]">{spec.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-[#F4F7FB] p-3 lg:col-span-5">
              <div className="flex items-center gap-2 px-2 pb-2 text-xs font-semibold text-[#0B162C]">
                <FolderTree className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Archivos entregados en unity-vr-app/</span>
              </div>
              <div className="space-y-1">
                {UNITY_PROJECT_FILES.map((file) => {
                  const isActive = file.id === activeFile.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedFileId(file.id)}
                      className={`w-full rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0B162C] text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-medium ${
                          isActive ? 'text-[#22D3EE]' : 'text-slate-500'
                        }`}
                      >
                        {file.category}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-xs font-medium">
                        {file.path.replace('unity-vr-app/', '')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#070F1F] p-5 text-slate-200 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#22D3EE]">
                  <FileCode2 className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono">{activeFile.path}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{activeFile.summary}</p>
                <pre className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-[#0B162C] p-4 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{activeFile.excerpt}</code>
                </pre>
              </div>

              <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs text-slate-400">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                <span>
                  Incluye instrucciones completas en <code className="text-slate-200">unity-vr-app/README.md</code> y{' '}
                  <code className="text-slate-200">unity-vr-app/Docs/ARQUITECTURA_Y_COMPILACION_QUEST3S.md</code>.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#F4F7FB] px-6 py-4">
          <p className="text-xs text-slate-600">
            También puedes probar ahora mismo la demostración interactiva 3D en el navegador.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B162C] hover:bg-slate-50 cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLaunchWebPreview();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Abrir vista previa 3D
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
