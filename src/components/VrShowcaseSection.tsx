import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Code2,
  Cpu,
  Glasses,
  Hand,
  Layers3,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import type { ClassroomScenarioId } from '../three/classroomSceneBuilder';

interface VrShowcaseSectionProps {
  onEnterClassroom: (scenario?: ClassroomScenarioId) => void;
  onOpenUnitySpecs: () => void;
}

const BRIDGE_PILLARS = [
  {
    icon: Layers3,
    title: 'Aula 3D y WebXR',
    detail: 'Sala navegable con 5 estaciones interactivas',
    accentClass: 'text-[#22D3EE]',
  },
  {
    icon: BrainCircuit,
    title: 'Inteligencia artificial',
    detail: 'Asistente guiado local y laboratorio de prompts',
    accentClass: 'text-[#A78BFA]',
  },
  {
    icon: Glasses,
    title: 'Meta Quest 3S',
    detail: 'Detección real WebXR y arquitectura Unity 6',
    accentClass: 'text-[#38BDF8]',
  },
];

const VR_PILLAR_HIGHLIGHTS: {
  scenario: ClassroomScenarioId;
  icon: typeof Layers3;
  title: string;
  text: string;
}[] = [
  {
    scenario: 'webdev',
    icon: Layers3,
    title: 'Desarrollo web en 3D',
    text: '4 bloques esenciales (cabecera, menú, contenido y pie) con código HTML y ejercicio final.',
  },
  {
    scenario: 'ai',
    icon: Cpu,
    title: 'Asistente IA local',
    text: 'Tres preguntas preparadas con explicación clara, ejemplo cotidiano y laboratorio de prompts.',
  },
  {
    scenario: 'cybersecurity',
    icon: ShieldCheck,
    title: 'Ciberseguridad visual',
    text: 'Correos ficticios simulados para detectar señales de phishing con corrección guiada.',
  },
  {
    scenario: 'explorer3d',
    icon: Hand,
    title: 'Ordenador 3D interactivo',
    text: 'Explora CPU, RAM, almacenamiento y placa base con despiece 3D, rotación, zoom y reto final.',
  },
];

export function VrShowcaseSection({
  onEnterClassroom,
  onOpenUnitySpecs,
}: VrShowcaseSectionProps) {
  return (
    <section
      id="experiencia-vr"
      className="techlearn-vr-gradient relative pb-20 pt-2 text-white sm:pb-28 sm:pt-4"
    >
      {/* Puente visual solapado sobre la línea divisoria (mitad fondo claro / mitad fondo oscuro) */}
      <div className="relative z-20 mx-auto -mt-14 max-w-6xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/15 bg-[#0B162C]/96 p-4 shadow-2xl shadow-[#070F1F]/45 sm:p-5">
          <div className="grid grid-cols-1 gap-4 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {BRIDGE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`flex items-center gap-3.5 ${
                    idx > 0 ? 'pt-3.5 md:pl-5 md:pt-0' : ''
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#070F1F]">
                    <Icon className={`h-5 w-5 ${pillar.accentClass}`} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-white">{pillar.title}</p>
                    <p className="mt-0.5 text-xs text-slate-300">{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Indicador interactivo de continuidad hacia el contenido 3D */}
        <div className="mt-4 flex justify-center">
          <a
            href="#aula-vr-contenido"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#070F1F]/90 px-4 py-1.5 text-xs font-semibold text-cyan-200 shadow-lg transition-colors hover:border-[#22D3EE]/70 hover:bg-[#0E1E3A] hover:text-white"
          >
            <span>Explorar experiencia 3D</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Contenido principal conectado visualmente bajo el puente */}
      <div
        id="aula-vr-contenido"
        className="relative z-10 mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#22D3EE]">
              <span>Experiencia principal · Aula TechLearn 360</span>
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-300">Entorno 3D web preparado para Meta Quest 3S</span>
            </p>

            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Entra en una nueva forma de aprender.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Camina libremente por una sala tecnológica curva con 5 estaciones interactivas
              independientes: Desarrollo Web en 3D, Ciberseguridad Visual, Inteligencia Artificial
              Educativa, Hardware 3D explotable y Progreso local.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onEnterClassroom('classroom')}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#06B6D4] px-5 py-3 text-sm font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B162C] cursor-pointer"
            >
              Entrar en el Aula 3D
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenUnitySpecs}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/25 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B162C] cursor-pointer"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Proyecto Unity para Meta Quest 3S
            </button>
          </div>
        </div>

        {/* Vista previa visual estática (el entorno WebGL 3D solo se carga al entrar en el aula) */}
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/15 bg-[#070F1F] shadow-2xl shadow-black/40">
          <div className="relative aspect-[16/9] max-h-[470px] w-full overflow-hidden">
            <img
              src={SITE_CONFIG.assets.metaQuestClassroom}
              alt="Vista previa del Aula TechLearn 360 en realidad virtual con estaciones interactivas"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070F1F] via-[#070F1F]/50 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-[#22D3EE]">
                  Entorno interactivo bajo demanda · WebGL y WebXR
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                  Aula TechLearn 360 en pantalla completa
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  Pulsa el botón para abrir el entorno tridimensional en un espacio propio y salir
                  cuando quieras de vuelta a esta página.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onEnterClassroom('classroom')}
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#06B6D4] px-6 py-3.5 text-sm font-bold text-[#070F1F] shadow-lg transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] cursor-pointer"
              >
                Entrar en el Aula 3D
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VR_PILLAR_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onEnterClassroom(item.scenario)}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left transition-colors hover:border-[#22D3EE]/45 hover:bg-white/[0.08] cursor-pointer"
              >
                <Icon className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-sm font-bold tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE] transition-transform group-hover:translate-x-0.5">
                  Abrir estación
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <Glasses className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
            <p className="leading-relaxed">
              <span className="font-semibold text-slate-200">
                Demostración web 3D y proyecto nativo separados:{' '}
              </span>
              la vista web utiliza WebGL y detecta WebXR cuando el dispositivo es compatible, sin
              simular una conexión nativa con Meta Quest 3S. La aplicación autónoma APK se mantiene
              en su proyecto independiente de Unity 6 + OpenXR.
            </p>
          </div>
        </div>
      </div>

      {/* Transición curva inferior suave hacia la sección clara de Soluciones (#F4F7FB) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14"
        >
          <path
            d="M0,12 C480,58 960,58 1440,12 L1440,64 L0,64 Z"
            fill="#F4F7FB"
          />
        </svg>
      </div>
    </section>
  );
}
