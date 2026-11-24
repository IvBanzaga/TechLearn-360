import { Briefcase, Building2, Code, GraduationCap, UserCheck } from 'lucide-react';
import { AUDIENCE_PROFILES } from '../data/landingContent';

const PROFILE_ICONS = {
  estudiantes: GraduationCap,
  empleo: Briefcase,
  autonomos: UserCheck,
  empresas: Building2,
  profesionales: Code,
};

export function AudienceSection() {
  return (
    <section className="techlearn-fade-soft-to-white relative pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#2563EB]">Público objetivo</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Diseñado para perfiles con distintas metas tecnológicas
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Desde quienes consolidan su formación inicial hasta equipos de pequeñas empresas y
            profesionales que desean actualizarse con herramientas prácticas.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {AUDIENCE_PROFILES.map((profile, idx) => {
            const Icon = PROFILE_ICONS[profile.id as keyof typeof PROFILE_ICONS] ?? GraduationCap;
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <article
                key={profile.id}
                className={`${spanClass} flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-150 hover:border-slate-300 hover:shadow-md hover:shadow-[#0B162C]/5`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B162C]/5 text-[#0B162C]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{profile.focus}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B162C]">
                    {profile.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {profile.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
