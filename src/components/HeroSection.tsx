import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onOpenVrDemo: () => void;
}

export function HeroSection({ onOpenVrDemo }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="techlearn-hero-gradient relative pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#2563EB]">
              <span>TechLearn 360</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600">{SITE_CONFIG.slogan}</span>
            </p>

            <h1 className="mt-4 text-balance font-display text-[clamp(2.25rem,3.9vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B162C]">
              Aprende tecnología. Explora nuevos entornos. Experimenta el futuro.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Accede al Aula TechLearn 360, explora contenidos tecnológicos en tres dimensiones y
              descubre nuevas formas de aprendizaje mediante experiencias interactivas.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenVrDemo}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer"
              >
                Entrar en el Aula 3D
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#soluciones"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B162C] transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Conocer TechLearn 360
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-[#0B162C] p-2 shadow-xl shadow-[#0B162C]/12">
              <MediaFrame
                src={SITE_CONFIG.assets.heroVrWorkspace}
                alt="Persona utilizando gafas de realidad virtual junto a dispositivos digitales y paneles tecnológicos interactivos de TechLearn 360"
                aspectClass="aspect-[16/10] lg:h-full lg:aspect-auto"
                className="rounded-[18px]"
                fallbackTitle="Aula interactiva TechLearn 360"
              />
              <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-b-[18px] bg-gradient-to-t from-[#070F1F]/90 via-[#070F1F]/45 to-transparent px-5 pb-4 pt-12">
                <p className="text-xs font-medium text-[#22D3EE]">
                  Pilar inmersivo · Aula TechLearn 360 en WebGL y Meta Quest 3S
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Interactúa en tres dimensiones con estaciones holográficas, código y modelos
                  técnicos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Separador curvo sutil hacia la sección oscura del Aula 3D (elimina el corte recto) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,48 C420,4 1020,4 1440,52 L1440,72 L0,72 Z"
            fill="#070F1F"
          />
          <path
            d="M0,48 C420,4 1020,4 1440,52"
            fill="none"
            stroke="rgba(34, 211, 238, 0.28)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
}
