import { useState } from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  Box,
  GraduationCap,
  Headset,
  X,
  Check,
  Clock,
} from 'lucide-react';
import { SOLUTIONS, type SolutionCardData } from '../data/landingContent';
import { SectionTransition } from './SectionTransition';

interface SolutionsSectionProps {
  onConsultPlan: (serviceName: string) => void;
}

const ICON_MAP = {
  formacion: GraduationCap,
  ia: BrainCircuit,
  ra: Box,
  asistencia: Headset,
};

const ACCENT_STYLES = {
  navy: {
    iconBox: 'bg-[#0B162C] text-white',
    button: 'text-[#0B162C] hover:text-[#2563EB]',
    label: 'Formación práctica',
  },
  ai: {
    iconBox: 'bg-[#7C3AED] text-white',
    button: 'text-[#6D28D9] hover:text-[#7C3AED]',
    label: 'Módulo de inteligencia artificial',
  },
  turquoise: {
    iconBox: 'bg-[#06B6D4] text-[#070F1F]',
    button: 'text-[#0891B2] hover:text-[#0B162C]',
    label: 'Visualización espacial',
  },
  electric: {
    iconBox: 'bg-[#2563EB] text-white',
    button: 'text-[#2563EB] hover:text-[#1D4ED8]',
    label: 'Soporte y orientación',
  },
};

export function SolutionsSection({ onConsultPlan }: SolutionsSectionProps) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionCardData | null>(null);

  return (
    <section id="soluciones" className="techlearn-surface-soft relative">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">Nuestras soluciones</p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
              Cuatro pilares integrados para dominar la tecnología
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Cada bloque combina aprendizaje guiado con herramientas interactivas y asistencia clara
            para aplicar lo aprendido sin fricción.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS.map((solution) => {
            const Icon = ICON_MAP[solution.id];
            const style = ACCENT_STYLES[solution.accent];

            return (
              <article
                key={solution.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-[#0B162C]/5"
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${style.iconBox}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <p className="mt-5 text-xs font-medium text-slate-500">{style.label}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0B162C]">
                    {solution.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {solution.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedSolution(solution)}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ${style.button}`}
                  >
                    Más información
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <SectionTransition
        toColor="#FFFFFF"
        variant="curve-down"
        strokeColor="rgba(37, 99, 235, 0.11)"
      />

      {selectedSolution && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F1F]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-modal-title"
          onClick={() => setSelectedSolution(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#7C3AED]">
                  Detalle de solución · TechLearn 360
                </p>
                <h3
                  id="solution-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#0B162C]"
                >
                  {selectedSolution.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                aria-label="Cerrar ventana"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0B162C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedSolution.details.overview}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-xl bg-[#F4F7FB] p-4">
                <p className="text-xs font-semibold text-[#0B162C]">
                  Disponible en esta primera versión
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                  {selectedSolution.details.availableNow.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-[#7C3AED]">
                  Previsto en próximas versiones
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                  {selectedSolution.details.plannedNext.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-600">
              <span className="font-semibold text-[#0B162C]">Aplicación práctica: </span>
              {selectedSolution.details.useCase}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedSolution.title;
                  setSelectedSolution(null);
                  onConsultPlan(title);
                }}
                className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Solicitar información
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
