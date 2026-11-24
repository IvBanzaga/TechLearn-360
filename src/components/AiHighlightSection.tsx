import { ArrowRight, BrainCircuit, MessageSquareText, ShieldCheck, Sliders } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MediaFrame } from './MediaFrame';
import { SectionTransition } from './SectionTransition';

interface AiHighlightSectionProps {
  onOpenAiInClassroom: () => void;
}

const AI_PILLARS = [
  {
    icon: MessageSquareText,
    title: 'Explicaciones adaptadas al nivel',
    description:
      'Traduce conceptos técnicos de desarrollo web, redes o ciberseguridad a explicaciones claras y paso a paso.',
  },
  {
    icon: Sliders,
    title: 'Práctica guiada de prompts',
    description:
      'Ayuda a comparar instrucciones genéricas frente a instrucciones bien estructuradas con contexto, rol y objetivo.',
  },
  {
    icon: ShieldCheck,
    title: 'Arquitectura preparada y segura',
    description:
      'La versión actual funciona con respuestas predefinidas locales y separa la interfaz para conectar una API segura en backend sin exponer claves.',
  },
];

export function AiHighlightSection({ onOpenAiInClassroom }: AiHighlightSectionProps) {
  return (
    <section
      id="inteligencia-artificial"
      className="techlearn-surface-ai relative"
    >
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#7C3AED]">
              <BrainCircuit className="h-4 w-4" aria-hidden="true" />
              <span>Inteligencia artificial educativa</span>
            </div>

            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
              Asistencia inteligente integrada en tu recorrido de aprendizaje
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              El asistente educativo de TechLearn 360 está diseñado para acompañar cada bloque
              práctico, responder dudas técnicas y recomendar ejercicios según tu avance.
            </p>

            <div className="mt-8 space-y-5">
              {AI_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#6D28D9]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0B162C]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenAiInClassroom}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
              >
                Probar módulo de IA en el Aula 3D
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <MediaFrame
                src={SITE_CONFIG.assets.aiAssistantLearning}
                alt="Usuaria aprendiendo frente a su portátil con una visualización holográfica de red neuronal y tarjetas de consulta del asistente de inteligencia artificial"
                aspectClass="aspect-[4/3]"
                className="rounded-xl"
                fallbackTitle="Asistente educativo con IA"
              />
              <div className="mt-4 px-2 pb-1">
                <p className="text-xs font-semibold text-[#7C3AED]">
                  Demostración local · Sin conexión a API externa en v1
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Puedes probar el asistente 3D y el evaluador de prompts directamente dentro del
                  Aula TechLearn 360 sin necesidad de registro.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionTransition
        toColor="#FFFFFF"
        variant="curve-down"
        strokeColor="rgba(6, 182, 212, 0.16)"
      />
    </section>
  );
}
