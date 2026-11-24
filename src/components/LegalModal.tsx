import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'legal' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F1F]/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-[#2563EB]">Información del proyecto</p>
            <h2 id="legal-modal-title" className="mt-1 font-display text-2xl font-bold text-[#0B162C]">
              {isPrivacy ? 'Política de privacidad' : 'Aviso legal'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar información legal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
          {isPrivacy ? (
            <>
              <p>
                TechLearn 360 se presenta en esta primera versión como prototipo funcional de
                plataforma web y arquitectura de aplicación educativa VR.
              </p>
              <p>
                Los datos introducidos en el formulario de contacto se validan exclusivamente de
                forma local en tu navegador y no se envían ni se almacenan en servidores externos
                mientras no exista un backend oficial conectado.
              </p>
              <p>
                Del mismo modo, el progreso registrado dentro de la demostración interactiva del
                Aula TechLearn 360 corresponde únicamente a la sesión local de prueba.
              </p>
            </>
          ) : (
            <>
              <p>
                TechLearn 360 es un concepto de plataforma digital de formación y asistencia
                tecnológica con inteligencia artificial, realidad aumentada y experiencia inmersiva
                para Meta Quest 3S.
              </p>
              <p>
                Los ejercicios de ciberseguridad incluidos en la demostración y en los scripts del
                proyecto Unity utilizan exclusivamente datos ficticios con finalidad educativa.
              </p>
              <p>
                Las modalidades de suscripción mostradas tienen carácter informativo y sus
                condiciones definitivas se detallarán en futuras versiones del servicio.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#0B162C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
