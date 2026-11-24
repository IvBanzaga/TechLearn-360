import { useState } from 'react';
import { Cpu, Globe, MonitorCog, ShieldAlert, ArrowRight } from 'lucide-react';
import { AR_EXAMPLES } from '../data/landingContent';
import { SITE_CONFIG } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';
import { SectionTransition } from './SectionTransition';

interface ArSectionProps {
  onOpenVrDemo: () => void;
}

const AR_ICONS = [Cpu, Globe, MonitorCog, ShieldAlert];

export function ArSection({ onOpenVrDemo }: ArSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = AR_EXAMPLES[activeIndex];

  return (
    <section id="realidad-aumentada" className="techlearn-surface-ar relative">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0891B2]">
            Experiencia con realidad aumentada
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Aprende interactuando con el entorno real.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Superpón modelos tridimensionales, capas de interfaz y escenarios prácticos sobre tu
            espacio de estudio mediante dispositivos móviles, tabletas y gafas compatibles.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-3 lg:col-span-6">
            {AR_EXAMPLES.map((item, index) => {
              const Icon = AR_ICONS[index];
              const isSelected = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                    isSelected
                      ? 'border-[#06B6D4] bg-[#F4F7FB] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#0B162C] text-[#22D3EE]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500">{item.subtitle}</p>
                      <h3 className="mt-1 font-display text-base font-bold text-[#0B162C]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                      {isSelected && (
                        <div className="mt-3 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
                          <span className="font-semibold text-[#0B162C]">Interacción: </span>
                          {item.interactionHint}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4 sm:p-5">
              <MediaFrame
                src={SITE_CONFIG.assets.arDevices3d}
                alt="Dispositivos móviles, tableta y gafas de realidad aumentada proyectando modelos tridimensionales de componentes de ordenador"
                aspectClass="aspect-[4/3]"
                className="rounded-xl"
                fallbackTitle="Dispositivos y modelos 3D en realidad aumentada"
              />

              <div className="mt-5 flex flex-col justify-between gap-4 rounded-xl bg-white p-5 border border-slate-200/80">
                <div>
                  <p className="text-xs font-medium text-[#0891B2]">{current.compatibleWith}</p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B162C]">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {current.interactionHint}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">
                    Explora la maqueta 3D interactiva desde el navegador
                  </span>
                  <button
                    type="button"
                    onClick={onOpenVrDemo}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#0B162C] cursor-pointer"
                  >
                    Probar modelos en 3D
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionTransition
        toColor="#F4F7FB"
        variant="tilt-right"
        strokeColor="rgba(37, 99, 235, 0.12)"
      />
    </section>
  );
}
