import { DIFFERENTIATION_ITEMS, ROADMAP_STATUS } from '../data/landingContent';

const ACCENT_LINE = {
  navy: 'bg-[#0B162C]',
  electric: 'bg-[#2563EB]',
  ai: 'bg-[#7C3AED]',
  turquoise: 'bg-[#06B6D4]',
};

export function DifferentiationSection() {
  return (
    <section className="techlearn-fade-diff-to-white relative pb-16 pt-12 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#7C3AED]">Diferenciación y transparencia</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#0B162C] sm:text-4xl">
            Un enfoque integral que une aprendizaje, simulación y soporte
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Frente a plataformas centradas únicamente en vídeo o teoría, TechLearn 360 conecta
            formación personalizada, práctica visual en 3D/RA/VR y asistencia tecnológica.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {DIFFERENTIATION_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className={`h-1.5 w-10 rounded-full ${ACCENT_LINE[item.accent]}`} />
                <p className="mt-4 font-mono text-xs text-slate-400 tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#0B162C]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-6 py-5">
            <h3 className="font-display text-lg font-bold text-[#0B162C]">
              Alcance actual del proyecto frente a futuras versiones
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Separamos con claridad las funcionalidades ya construidas en esta primera entrega de
              las ampliaciones planificadas en la hoja de ruta.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F4F7FB] text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-6 py-3.5">Área</th>
                  <th className="px-6 py-3.5">Primera versión actual</th>
                  <th className="px-6 py-3.5">Previsto en futuras versiones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ROADMAP_STATUS.map((row) => (
                  <tr key={row.area} className="align-top">
                    <td className="px-6 py-4 font-semibold text-[#0B162C]">{row.area}</td>
                    <td className="px-6 py-4 text-slate-700">{row.currentPrototype}</td>
                    <td className="px-6 py-4 text-slate-600">{row.futureVersions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
