import { CheckCircle2 } from 'lucide-react';
import { PROBLEM_NEEDS } from '../data/landingContent';
import { SITE_CONFIG } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';

export function ProblemSection() {
  return (
    <section className="relative bg-white pb-12 pt-14 sm:pb-14 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#2563EB]">El problema que resolvemos</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            La tecnología avanza. Tus conocimientos también pueden hacerlo.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            La transformación digital exige comprender herramientas nuevas, proteger la actividad
            diaria y aplicar conceptos técnicos en situaciones reales. TechLearn 360 integra
            formación personalizada, práctica visual y asistencia tecnológica en un mismo entorno.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F4F7FB]/70 px-6 py-2 sm:px-8 lg:col-span-7">
            {PROBLEM_NEEDS.map((item) => (
              <article key={item.number} className="py-6 first:pt-5 last:pb-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-semibold text-[#2563EB] tabular-nums">
                    {item.number}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B162C]">{item.need}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <div className="mt-3.5 flex items-start gap-2.5 text-sm font-medium text-[#0B162C]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]"
                    aria-hidden="true"
                  />
                  <span>{item.response}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <MediaFrame
                src={SITE_CONFIG.assets.holographicWorkspace}
                alt="Espacio de aprendizaje tecnológico de TechLearn 360 con asistente de inteligencia artificial, programación web, modelos 3D, ciberseguridad y asistencia técnica"
                aspectClass="aspect-square"
                className="rounded-xl"
                fallbackTitle="Espacio de aprendizaje integrado"
              />
              <div className="mt-4 px-2 pb-1">
                <p className="font-display text-base font-bold text-[#0B162C]">
                  Formación, práctica y asistencia en una sola plataforma
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Pensado para reducir la brecha entre la teoría y la aplicación práctica diaria en
                  estudiantes, particulares, autónomos y pequeñas empresas.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-slate-200/90 to-transparent sm:mt-16"
        />
      </div>
    </section>
  );
}
