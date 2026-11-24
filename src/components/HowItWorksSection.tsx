import { HOW_IT_WORKS_STEPS } from '../data/landingContent';
import { SectionTransition } from './SectionTransition';

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 sm:pb-16 sm:pt-8 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Cómo funciona</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Cuatro pasos para aprender y aplicar tecnología a tu ritmo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Un recorrido claro desde la creación del perfil hasta el seguimiento de actividades
            prácticas en web, realidad aumentada y aula virtual.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FB]/65 p-6 transition-colors duration-150 hover:border-[#2563EB]/40 hover:bg-white"
            >
              <div>
                <span className="font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B162C]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]" />
            </div>
          ))}
        </div>
      </div>

      <SectionTransition
        toColor="#F4F7FB"
        variant="curve-up"
        strokeColor="rgba(124, 58, 237, 0.14)"
      />
    </section>
  );
}
