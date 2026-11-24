import { ArrowRight, CheckCircle2, Circle, Info, RotateCcw } from 'lucide-react';
import {
  ACTIVITY_CATALOG,
  DESK_CATEGORIES,
  type ActivityCompletionRecord,
  type ActivityId,
  type DeskCategoryId,
} from '../../data/workDeskContent';

interface LearningProgressProps {
  progressMap: Partial<Record<ActivityId, ActivityCompletionRecord>>;
  onLaunchActivity: (categoryId: DeskCategoryId, activityId: ActivityId) => void;
  onResetAllProgress: () => void;
}

export function LearningProgress({
  progressMap,
  onLaunchActivity,
  onResetAllProgress,
}: LearningProgressProps) {
  const totalCount = ACTIVITY_CATALOG.length;
  const completedList = ACTIVITY_CATALOG.filter((a) => progressMap[a.id]?.completed);
  const completedCount = completedList.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const totalEarnedPoints = completedList.reduce(
    (sum, a) => sum + (progressMap[a.id]?.score ?? 0),
    0,
  );
  const totalPossiblePoints = completedList.reduce((sum, a) => sum + a.maxScore, 0);

  return (
    <div className="space-y-3">
      {/* Aviso transparente sobre almacenamiento local de demostración */}
      <div className="flex flex-wrap items-start justify-between gap-2.5 rounded-xl border border-[#06B6D4]/30 bg-[#070F1F] p-3 text-xs text-slate-200">
        <div className="flex items-start gap-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-white">Seguimiento local de sesión (modo demostración): </strong>
            tu progreso se guarda en el navegador durante esta visita. Todavía no existe un sistema
            de cuentas de usuario ni sincronización en servidor.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetAllProgress}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reiniciar progreso
        </button>
      </div>

      {/* Resumen numérico + barra de avance */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3">
          <p className="text-[11px] font-medium text-slate-400">Progreso general</p>
          <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white">
            {percent}%
          </p>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#7C3AED] transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3">
          <p className="text-[11px] font-medium text-slate-400">Actividades completadas</p>
          <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#22D3EE]">
            {completedCount} / {totalCount}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Disponibles en las 4 áreas educativas
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3">
          <p className="text-[11px] font-medium text-slate-400">Resultados acumulados</p>
          <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-emerald-300">
            {totalPossiblePoints > 0 ? `${totalEarnedPoints} / ${totalPossiblePoints}` : '—'}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {totalPossiblePoints > 0
              ? 'Aciertos en ejercicios finalizados'
              : 'Completa una actividad para ver tu nota'}
          </p>
        </div>
      </div>

      {/* Lista detallada de actividades disponibles y resultados */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {ACTIVITY_CATALOG.map((item) => {
          const rec = progressMap[item.id];
          const catMeta = DESK_CATEGORIES.find((c) => c.id === item.categoryId);
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#070F1F] px-3 py-2.5"
            >
              <div className="flex min-w-0 items-start gap-2.5">
                {rec?.completed ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-[#22D3EE]">
                    {catMeta?.shortTitle}
                  </p>
                  <p className="truncate text-xs font-semibold text-white">{item.title}</p>
                  <p className="text-[11px] tabular-nums text-slate-400">
                    {rec?.completed
                      ? `Resultado: ${rec.score} / ${rec.maxScore} aciertos · ${rec.completedAtLabel}`
                      : 'Pendiente de realizar'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLaunchActivity(item.categoryId, item.id)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#06B6D4] hover:text-[#070F1F] cursor-pointer"
              >
                {rec?.completed ? 'Repetir' : 'Abrir'}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
