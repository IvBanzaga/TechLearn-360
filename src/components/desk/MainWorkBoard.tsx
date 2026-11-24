import {
  DESK_CATEGORIES,
  type ActivityCompletionRecord,
  type ActivityId,
  type DeskCategoryId,
} from '../../data/workDeskContent';
import { LearningCategory } from './LearningCategory';

interface MainWorkBoardProps {
  progressMap: Partial<Record<ActivityId, ActivityCompletionRecord>>;
  onSelectCategory: (categoryId: DeskCategoryId) => void;
}

export function MainWorkBoard({ progressMap, onSelectCategory }: MainWorkBoardProps) {
  const totalActivities = DESK_CATEGORIES.reduce((sum, c) => sum + c.activityIds.length, 0);
  const completedActivities = Object.values(progressMap).filter((r) => r?.completed).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-sm font-bold text-white">
            Tablero principal · Mesa de trabajo TechLearn 360
          </p>
          <p className="text-xs text-slate-300">
            Pulsa cualquiera de las 6 tarjetas sobre la mesa 3D o aquí debajo para abrir su espacio
            de trabajo.
          </p>
        </div>

        <div className="text-xs font-semibold tabular-nums text-[#22D3EE]">
          Progreso de sesión: {completedActivities} / {totalActivities} actividades
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {DESK_CATEGORIES.map((category) => {
          const completedCount = category.activityIds.filter(
            (id) => progressMap[id]?.completed,
          ).length;

          return (
            <LearningCategory
              key={category.id}
              category={category}
              completedCount={completedCount}
              totalCount={category.activityIds.length}
              onSelect={onSelectCategory}
            />
          );
        })}
      </div>
    </div>
  );
}
