import { ArrowRight, CheckCircle2, HelpCircle, LayoutGrid } from 'lucide-react';
import {
  ACTIVITY_CATALOG,
  DESK_CATEGORIES,
  type ActivityCompletionRecord,
  type ActivityId,
  type DeskCategoryId,
} from '../../data/workDeskContent';
import type { ExplorerModelId, WebElementId } from '../../data/workDeskTypes';
import { LearningActivity } from './LearningActivity';
import { LearningProgress } from './LearningProgress';
import { DeskToolsPanel } from './DeskToolsPanel';

interface LearningWorkspaceProps {
  categoryId: DeskCategoryId;
  activeActivityId: ActivityId | null;
  progressMap: Partial<Record<ActivityId, ActivityCompletionRecord>>;
  selectedWebElement: WebElementId;
  selectedExplorerPart: string;
  lastWeb3DClick: { elementId: WebElementId; seq: number } | null;
  lastExplorer3DClick: { partId: string; seq: number } | null;
  onSelectActivity: (activityId: ActivityId | null) => void;
  onLaunchFromProgress: (categoryId: DeskCategoryId, activityId: ActivityId) => void;
  onBackToBoard: () => void;
  onOpenHelp: () => void;
  onSelectWebElement: (id: WebElementId) => void;
  onSelectExplorerModel: (model: ExplorerModelId) => void;
  onSelectExplorerPart: (partId: string) => void;
  onRotateModelLeft: () => void;
  onRotateModelRight: () => void;
  onZoomModelIn: () => void;
  onZoomModelOut: () => void;
  onResetModelTransform: () => void;
  onCompleteActivity: (activityId: ActivityId, score: number, maxScore: number) => void;
  onResetAllProgress: () => void;
}

export function LearningWorkspace({
  categoryId,
  activeActivityId,
  progressMap,
  selectedWebElement,
  selectedExplorerPart,
  lastWeb3DClick,
  lastExplorer3DClick,
  onSelectActivity,
  onLaunchFromProgress,
  onBackToBoard,
  onOpenHelp,
  onSelectWebElement,
  onSelectExplorerModel,
  onSelectExplorerPart,
  onRotateModelLeft,
  onRotateModelRight,
  onZoomModelIn,
  onZoomModelOut,
  onResetModelTransform,
  onCompleteActivity,
  onResetAllProgress,
}: LearningWorkspaceProps) {
  const category = DESK_CATEGORIES.find((c) => c.id === categoryId) ?? DESK_CATEGORIES[0];
  const categoryActivities = ACTIVITY_CATALOG.filter((a) => a.categoryId === categoryId);

  return (
    <div className="space-y-3">
      {/* Cabecera constante del espacio de trabajo con regreso visible al tablero */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="text-[11px] font-semibold" style={{ color: category.accentHex }}>
            Espacio de trabajo sobre la mesa
          </p>
          <h4 className="font-display text-base font-bold text-white">{category.title}</h4>
          {!activeActivityId && (
            <p className="mt-0.5 text-xs text-slate-300">{category.workspaceIntro}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Ayuda
          </button>

          <button
            type="button"
            onClick={onBackToBoard}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#06B6D4]/45 bg-[#132547] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1B3361] cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Volver al tablero
          </button>
        </div>
      </div>

      {/* Contenido del espacio según la categoría */}
      {categoryId === 'progress' && (
        <LearningProgress
          progressMap={progressMap}
          onLaunchActivity={onLaunchFromProgress}
          onResetAllProgress={onResetAllProgress}
        />
      )}

      {categoryId === 'tools' && <DeskToolsPanel />}

      {categoryId !== 'progress' && categoryId !== 'tools' && !activeActivityId && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {categoryActivities.map((act, idx) => {
            const rec = progressMap[act.id];
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => onSelectActivity(act.id)}
                className="group flex flex-col justify-between rounded-xl border border-white/12 bg-[#070F1F] p-3.5 text-left transition-colors hover:border-[#22D3EE]/60 hover:bg-[#0F1E3A] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-[#22D3EE]">Actividad {idx + 1}</span>
                    {rec?.completed && (
                      <span className="inline-flex items-center gap-1 tabular-nums text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {rec.score}/{rec.maxScore}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 font-display text-sm font-bold text-white">{act.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{act.shortDesc}</p>
                </div>

                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#22D3EE]">
                  {rec?.completed ? 'Volver a practicar' : 'Iniciar actividad'}
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {categoryId !== 'progress' && categoryId !== 'tools' && activeActivityId && (
        <LearningActivity
          activityId={activeActivityId}
          selectedWebElement={selectedWebElement}
          selectedExplorerPart={selectedExplorerPart}
          lastWeb3DClick={lastWeb3DClick}
          lastExplorer3DClick={lastExplorer3DClick}
          onSelectWebElement={onSelectWebElement}
          onSelectExplorerModel={onSelectExplorerModel}
          onSelectExplorerPart={onSelectExplorerPart}
          onRotateModelLeft={onRotateModelLeft}
          onRotateModelRight={onRotateModelRight}
          onZoomModelIn={onZoomModelIn}
          onZoomModelOut={onZoomModelOut}
          onResetModelTransform={onResetModelTransform}
          onCompleteActivity={onCompleteActivity}
          onBackToActivities={() => onSelectActivity(null)}
          onBackToBoard={onBackToBoard}
        />
      )}
    </div>
  );
}
