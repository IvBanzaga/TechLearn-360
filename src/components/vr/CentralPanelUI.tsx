import { ArrowRight } from 'lucide-react';
import { CLASSROOM_PANELS } from '../../data/vrDemoContent';
import type { ClassroomPanelId, ClassroomScenarioId } from '../../three/classroomSceneBuilder';

interface CentralPanelUIProps {
  selectedPanelId: ClassroomPanelId | null;
  onFocusPanel: (panelId: ClassroomPanelId) => void;
  onEnterScenario: (scenario: ClassroomScenarioId) => void;
}

export function CentralPanelUI({
  selectedPanelId,
  onFocusPanel,
  onEnterScenario,
}: CentralPanelUIProps) {
  const activeDetail = selectedPanelId ? CLASSROOM_PANELS[selectedPanelId] : CLASSROOM_PANELS.central;

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
      <div className="flex flex-wrap content-start gap-1.5 lg:col-span-5">
        {(Object.keys(CLASSROOM_PANELS) as ClassroomPanelId[]).map((pid) => {
          const item = CLASSROOM_PANELS[pid];
          const isActive = (selectedPanelId ?? 'central') === pid;
          return (
            <button
              key={pid}
              type="button"
              onClick={() => onFocusPanel(pid)}
              className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#06B6D4] bg-[#132342] text-white'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09]'
              }`}
            >
              {item.title.replace('Panel de ', '').replace('Panel ', '')}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-7 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-[#22D3EE]">{activeDetail.areaLabel}</p>
          <p className="mt-0.5 font-display text-sm font-bold text-white">{activeDetail.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {activeDetail.description} {activeDetail.functionality}
          </p>
        </div>

        {activeDetail.targetScenario !== 'classroom' && (
          <button
            type="button"
            onClick={() => onEnterScenario(activeDetail.targetScenario)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer"
          >
            {activeDetail.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
