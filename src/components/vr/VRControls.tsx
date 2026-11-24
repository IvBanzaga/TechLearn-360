import {
  Glasses,
  HelpCircle,
  LayoutGrid,
  LogOut,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { DeskCategoryId } from '../../data/workDeskContent';
import type { XRCompatibilityState } from '../../hooks/useXRDetection';

interface VRControlsProps {
  activeCategory: DeskCategoryId | null;
  activeTitle: string;
  animationsEnabled: boolean;
  showHelp: boolean;
  compatibility: XRCompatibilityState;
  onReturnToBoard: () => void;
  onToggleHelp: () => void;
  onResetView: () => void;
  onToggleAnimations: () => void;
  onEnterWebXr: () => void;
  onExitClassroom: () => void;
}

export function VRControls({
  activeCategory,
  activeTitle,
  animationsEnabled,
  showHelp,
  compatibility,
  onReturnToBoard,
  onToggleHelp,
  onResetView,
  onToggleAnimations,
  onEnterWebXr,
  onExitClassroom,
}: VRControlsProps) {
  return (
    <header className="shrink-0 border-b border-white/15 bg-[#070F1F] px-3.5 py-2.5 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium text-slate-300">
            <span className="text-[#22D3EE]">Mesa de trabajo TechLearn 360</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>
              {compatibility.webglSupported ? `${compatibility.webglVersion} activo` : 'Sin WebGL'}
            </span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>
              {!compatibility.webxrChecked
                ? 'Comprobando WebXR'
                : compatibility.webxrSupported
                  ? 'WebXR disponible'
                  : 'Modo 3D navegador'}
            </span>
          </div>
          <h3 className="mt-0.5 truncate font-display text-sm font-bold text-white">
            {activeTitle}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {activeCategory !== null && (
          <button
            type="button"
            onClick={onReturnToBoard}
            title="Volver al tablero principal con las 6 áreas"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#22D3EE]/45 bg-[#112344]/95 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#193360] cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Volver al tablero
          </button>
        )}

        <button
          type="button"
          onClick={onToggleHelp}
          title="Ver guía rápida de uso e interacción"
          aria-pressed={showHelp}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
            showHelp
              ? 'border-[#22D3EE] bg-[#06B6D4]/20 text-white'
              : 'border-white/20 bg-[#070F1F]/92 text-slate-200 hover:bg-[#132342]'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
          <span className="hidden sm:inline">Ayuda</span>
        </button>

        <button
          type="button"
          onClick={onResetView}
          title="Restablecer vista inicial de la mesa"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/20 bg-[#070F1F]/92 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#132342] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden lg:inline">Restablecer vista</span>
        </button>

        <button
          type="button"
          onClick={onToggleAnimations}
          title={animationsEnabled ? 'Pausar animaciones' : 'Activar animaciones'}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/20 bg-[#070F1F]/92 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#132342] cursor-pointer"
        >
          {animationsEnabled ? (
            <>
              <Pause className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span className="hidden xl:inline">Pausar animaciones</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span className="hidden xl:inline">Activar animaciones</span>
            </>
          )}
        </button>

        {compatibility.webxrSupported && (
          <button
            type="button"
            onClick={onEnterWebXr}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#06B6D4] px-3 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
          >
            <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
            Entrar en WebXR
          </button>
        )}

        <button
          type="button"
          onClick={onExitClassroom}
          title="Salir del aula virtual y volver a la página"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-rose-400/45 bg-[#1C1226]/95 px-3 py-2 text-xs font-semibold text-rose-100 transition-colors hover:bg-rose-950/90 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
          Salir del aula
        </button>
        </div>
      </div>
    </header>
  );
}
