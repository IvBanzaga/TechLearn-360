import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  RotateCw,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PC_COMPONENTS, PC_COMPONENT_QUIZ } from '../../data/vrDemoContent';
import type { PcComponentId } from '../../three/classroomSceneBuilder';

interface Exploration3DPanelUIProps {
  selectedComponent: PcComponentId;
  last3DClickEvent: { componentId: PcComponentId; seq: number } | null;
  onSelectComponent: (componentId: PcComponentId) => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetModel: () => void;
}

type ExplorerPhase = 'explore' | 'activity' | 'result';

function ComponentIllustration({ componentId }: { componentId: PcComponentId }) {
  if (componentId === 'cpu') {
    return (
      <svg viewBox="0 0 88 88" className="h-16 w-16 shrink-0" aria-hidden="true">
        <rect x="20" y="20" width="48" height="48" rx="8" fill="#132342" stroke="#22D3EE" strokeWidth="2.5" />
        <rect x="31" y="31" width="26" height="26" rx="4" fill="#06B6D4" fillOpacity="0.28" stroke="#67E8F9" strokeWidth="2" />
        <rect x="38" y="38" width="12" height="12" rx="2" fill="#22D3EE" />
        {[28, 40, 52, 60].map((pos) => (
          <g key={pos} stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
            <line x1={pos} y1="10" x2={pos} y2="18" />
            <line x1={pos} y1="70" x2={pos} y2="78" />
            <line x1="10" y1={pos} x2="18" y2={pos} />
            <line x1="70" y1={pos} x2="78" y2={pos} />
          </g>
        ))}
      </svg>
    );
  }

  if (componentId === 'ram') {
    return (
      <svg viewBox="0 0 88 88" className="h-16 w-16 shrink-0" aria-hidden="true">
        <rect x="12" y="24" width="64" height="34" rx="5" fill="#132342" stroke="#3B82F6" strokeWidth="2.5" />
        {[18, 32, 46, 60].map((x) => (
          <rect key={x} x={x} y="31" width="10" height="18" rx="2" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
        ))}
        <line x1="18" y1="62" x2="40" y2="62" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="48" y1="62" x2="70" y2="62" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (componentId === 'storage') {
    return (
      <svg viewBox="0 0 88 88" className="h-16 w-16 shrink-0" aria-hidden="true">
        <rect x="12" y="27" width="64" height="34" rx="6" fill="#1D173A" stroke="#8B5CF6" strokeWidth="2.5" />
        <rect x="16" y="34" width="9" height="20" rx="2" fill="#C4B5FD" />
        <rect x="30" y="34" width="18" height="20" rx="3" fill="#7C3AED" stroke="#DDD6FE" strokeWidth="1.5" />
        <rect x="53" y="34" width="17" height="20" rx="3" fill="#6D28D9" stroke="#DDD6FE" strokeWidth="1.5" />
        <circle cx="71" cy="44" r="2.5" fill="#22D3EE" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 88 88" className="h-16 w-16 shrink-0" aria-hidden="true">
      <rect x="12" y="14" width="64" height="60" rx="7" fill="#10254A" stroke="#38BDF8" strokeWidth="2.5" />
      <rect x="20" y="22" width="22" height="22" rx="4" fill="#0B162C" stroke="#22D3EE" strokeWidth="2" />
      <rect x="50" y="22" width="7" height="24" rx="2" fill="#3B82F6" />
      <rect x="61" y="22" width="7" height="24" rx="2" fill="#06B6D4" />
      <rect x="20" y="54" width="46" height="10" rx="3" fill="#7C3AED" fillOpacity="0.85" />
      <path d="M42 33 H50 M31 44 V54" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Exploration3DPanelUI({
  selectedComponent,
  last3DClickEvent,
  onSelectComponent,
  onRotateLeft,
  onRotateRight,
  onZoomIn,
  onZoomOut,
  onResetModel,
}: Exploration3DPanelUIProps) {
  const [phase, setPhase] = useState<ExplorerPhase>('explore');
  const [exploredIds, setExploredIds] = useState<PcComponentId[]>(['cpu']);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, PcComponentId>>({});

  const activeInfo =
    PC_COMPONENTS.find((item) => item.id === selectedComponent) ?? PC_COMPONENTS[0];
  const currentQuestion = PC_COMPONENT_QUIZ[questionIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleExploreSelect = (id: PcComponentId) => {
    onSelectComponent(id);
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleAnswerSelect = (id: PcComponentId) => {
    if (!currentQuestion || answers[currentQuestion.id]) return;
    onSelectComponent(id);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: id,
    }));
  };

  useEffect(() => {
    if (!last3DClickEvent) return;
    const { componentId } = last3DClickEvent;
    if (phase === 'explore') {
      setExploredIds((prev) => (prev.includes(componentId) ? prev : [...prev, componentId]));
    } else if (phase === 'activity' && currentQuestion && !answers[currentQuestion.id]) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: componentId,
      }));
    }
  }, [last3DClickEvent]); // eslint-disable-line react-hooks/exhaustive-deps

  const correctCount = PC_COMPONENT_QUIZ.filter(
    (q) => answers[q.id] === q.correctComponentId,
  ).length;

  const handleRestart = () => {
    setPhase('explore');
    setExploredIds(['cpu']);
    setQuestionIndex(0);
    setAnswers({});
    onSelectComponent('cpu');
    onResetModel();
  };

  const handleNextQuestion = () => {
    if (questionIndex < PC_COMPONENT_QUIZ.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setPhase('result');
    }
  };

  return (
    <div className="space-y-3">
      {/* Cabecera pedagógica + controles sencillos de rotación y zoom */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-sm font-bold text-white">
            Conoce los componentes de un ordenador · Modelo 3D interactivo
          </p>
          <p className="text-xs text-slate-300">
            {phase === 'explore' &&
              'Pulsa cada pieza (en los botones o en el ordenador 3D) y usa girar o zoom para observarla.'}
            {phase === 'activity' &&
              'Identifica qué pieza cumple cada función (puedes pulsar el botón o hacer clic en el modelo 3D).'}
            {phase === 'result' &&
              'Consulta tu puntuación final y vuelve a explorar las piezas cuando quieras.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onRotateLeft}
            title="Girar modelo a la izquierda"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#070F1F] px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden sm:inline">Girar izq.</span>
          </button>
          <button
            type="button"
            onClick={onRotateRight}
            title="Girar modelo a la derecha"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#070F1F] px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden sm:inline">Girar der.</span>
          </button>
          <button
            type="button"
            onClick={onZoomIn}
            title="Acercar modelo"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#070F1F] px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden md:inline">Acercar</span>
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            title="Alejar modelo"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#070F1F] px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden md:inline">Alejar</span>
          </button>
          <button
            type="button"
            onClick={handleRestart}
            title="Reiniciar demostración"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" aria-hidden="true" />
            Volver a empezar
          </button>
        </div>
      </div>

      {/* FASE 1: EXPLORACIÓN DE LOS 4 COMPONENTES */}
      {phase === 'explore' && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>4 componentes seleccionables</span>
              <span className="tabular-nums text-[#22D3EE]">
                Explorados: {exploredIds.length} / {PC_COMPONENTS.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {PC_COMPONENTS.map((comp) => {
                const isSelected = selectedComponent === comp.id;
                const isVisited = exploredIds.includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => handleExploreSelect(comp.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#132342] text-white'
                        : 'border-white/10 bg-[#070F1F] text-slate-200 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: comp.colorHex }}
                      />
                      {comp.shortName}
                    </span>
                    {isVisited && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setPhase('activity');
                setQuestionIndex(0);
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
            >
              Pasar a la actividad de identificación
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-7">
            <ComponentIllustration componentId={activeInfo.id} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#22D3EE]">
                {activeInfo.functionTitle}
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">
                {activeInfo.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">
                {activeInfo.explanation}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                <strong className="text-slate-200">En palabras sencillas: </strong>
                {activeInfo.everydayExample}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* FASE 2: ACTIVIDAD FINAL DE IDENTIFICACIÓN POR FUNCIÓN */}
      {phase === 'activity' && currentQuestion && (
        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-400">
            <span className="tabular-nums text-[#22D3EE]">
              Pregunta {questionIndex + 1} de {PC_COMPONENT_QUIZ.length}
            </span>
            <button
              type="button"
              onClick={() => setPhase('explore')}
              className="text-slate-300 underline-offset-2 hover:text-white hover:underline cursor-pointer"
            >
              Volver a revisar las 4 piezas
            </button>
          </div>

          <p className="mt-1.5 font-display text-sm font-bold text-white">
            {currentQuestion.prompt}
          </p>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PC_COMPONENTS.map((comp) => {
              const isChosen = currentAnswer === comp.id;
              const isRight = comp.id === currentQuestion.correctComponentId;
              let btnStyle =
                'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
              if (currentAnswer) {
                if (isRight) {
                  btnStyle = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                } else if (isChosen) {
                  btnStyle = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                } else {
                  btnStyle = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
              }

              return (
                <button
                  key={comp.id}
                  type="button"
                  disabled={Boolean(currentAnswer)}
                  onClick={() => handleAnswerSelect(comp.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  {comp.name}
                </button>
              );
            })}
          </div>

          {currentAnswer && (
            <div className="mt-3 flex flex-col justify-between gap-2.5 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2 text-xs">
                {currentAnswer === currentQuestion.correctComponentId ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                )}
                <p className="leading-relaxed text-slate-200">
                  <strong className="text-white">
                    {currentAnswer === currentQuestion.correctComponentId
                      ? '¡Correcto! '
                      : 'Revisa esta función: '}
                  </strong>
                  {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
              >
                {questionIndex < PC_COMPONENT_QUIZ.length - 1
                  ? 'Siguiente pregunta'
                  : 'Ver resultado final'}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* FASE 3: RESULTADO FINAL */}
      {phase === 'result' && (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#070F1F] p-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-2 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold text-[#22D3EE]">Actividad completada</p>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {correctCount} / {PC_COMPONENT_QUIZ.length} aciertos
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {correctCount === PC_COMPONENT_QUIZ.length
                  ? 'Excelente: ya sabes identificar las cuatro piezas esenciales de un ordenador y su papel.'
                  : 'Buen trabajo: consulta las explicaciones de cada pieza y repite el reto para afianzarlo.'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Volver a empezar
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-8">
            {PC_COMPONENT_QUIZ.map((q) => {
              const ok = answers[q.id] === q.correctComponentId;
              const comp = PC_COMPONENTS.find((c) => c.id === q.correctComponentId);
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-semibold text-white">
                    {ok ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    )}
                    <span>{comp?.name}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
