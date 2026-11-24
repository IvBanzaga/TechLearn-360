import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingContent';
import { SectionTransition } from './SectionTransition';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-white">
      <div className="mx-auto max-w-4xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Preguntas frecuentes</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Respuestas claras sobre TechLearn 360 y la experiencia VR
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Resolvemos las principales dudas sobre la plataforma, la inteligencia artificial, la
            realidad aumentada, Meta Quest 3S, los planes y la compatibilidad.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => handleToggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F4F7FB]/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
                >
                  <div>
                    <span className="text-xs font-medium text-slate-500">{item.category}</span>
                    <p className="mt-1 font-display text-base font-bold text-[#0B162C]">
                      {item.question}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#2563EB]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div id={`panel-${item.id}`} className="px-6 pb-6 pt-1">
                    <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <SectionTransition
        toColor="#F4F7FB"
        variant="curve-up"
        strokeColor="rgba(37, 99, 235, 0.12)"
      />
    </section>
  );
}
