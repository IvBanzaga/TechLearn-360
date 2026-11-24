import { ChevronDown, ChevronUp } from 'lucide-react';
import { VR_SCENARIOS } from '../../data/vrDemoContent';
import type { ClassroomScenarioId } from '../../three/classroomSceneBuilder';

interface VRNavigationProps {
  activeScenario: ClassroomScenarioId;
  dockCollapsed: boolean;
  onToggleDock: () => void;
  onSelectScenario: (scenario: ClassroomScenarioId) => void;
}

export function VRNavigation({
  activeScenario,
  dockCollapsed,
  onToggleDock,
  onSelectScenario,
}: VRNavigationProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#081224] px-3.5 py-2.5 sm:px-5">
      <div className="flex flex-wrap items-center gap-1.5">
        {VR_SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => onSelectScenario(sc.id)}
            className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:px-3 ${
              activeScenario === sc.id
                ? 'bg-[#06B6D4] text-[#070F1F]'
                : 'bg-white/[0.06] text-slate-200 hover:bg-white/[0.12]'
            }`}
          >
            {sc.number}. {sc.title}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onToggleDock}
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/[0.12] cursor-pointer"
      >
        {dockCollapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Mostrar panel educativo
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Ocultar panel
          </>
        )}
      </button>
    </div>
  );
}
