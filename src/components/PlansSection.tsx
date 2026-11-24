import { Check } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/landingContent';
import { SectionTransition } from './SectionTransition';

interface PlansSectionProps {
  onSelectPlan: (serviceName: string) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  return (
    <section id="planes" className="techlearn-surface-plans relative">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#2563EB]">Modelo de suscripción</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Modalidades adaptadas a cada etapa de aprendizaje
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Tres opciones pensadas para particulares, usuarios avanzados y pequeñas organizaciones.
            Las condiciones y tarifas definitivas se publicarán en el lanzamiento comercial.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isHighlighted = Boolean(plan.highlighted);

            return (
              <article
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-all duration-150 ${
                  isHighlighted
                    ? 'bg-[#0B162C] text-white shadow-xl shadow-[#0B162C]/15 ring-1 ring-[#06B6D4]/40'
                    : 'border border-slate-200 bg-[#F4F7FB]/70 text-[#0B162C] hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold ${
                      isHighlighted ? 'text-[#22D3EE]' : 'text-[#2563EB]'
                    }`}
                  >
                    {isHighlighted ? 'Formación completa con IA y RA' : 'Modalidad prevista'}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-bold">{plan.name}</h3>

                  <p
                    className={`mt-2 font-display text-base font-semibold ${
                      isHighlighted ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    {plan.id === 'gratuito' ? 'Próximamente' : 'Consultar planes'}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isHighlighted ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {plan.summary}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 text-sm ${
                      isHighlighted ? 'border-white/10 text-slate-200' : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-[#22D3EE]' : 'text-[#2563EB]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.serviceValue)}
                    className={`w-full rounded-xl px-5 py-3 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isHighlighted
                        ? 'bg-[#06B6D4] text-[#070F1F] hover:bg-[#22D3EE] focus-visible:ring-[#22D3EE] focus-visible:ring-offset-[#0B162C]'
                        : 'bg-[#0B162C] text-white hover:bg-[#1D4ED8] focus-visible:ring-[#2563EB]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <SectionTransition
        toColor="#F4F7FB"
        variant="tilt-left"
        strokeColor="rgba(124, 58, 237, 0.12)"
      />
    </section>
  );
}
