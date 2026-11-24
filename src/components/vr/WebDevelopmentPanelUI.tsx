import { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Code2, RotateCcw, XCircle } from 'lucide-react';
import { WEB_DEV_ELEMENTS, WEB_DEV_QUIZ_QUESTIONS } from '../../data/vrDemoContent';
import type { WebElementId } from '../../three/classroomSceneBuilder';

export type WebLayerKey = WebElementId;

interface WebDevelopmentPanelUIProps {
  selectedElement: WebElementId;
  last3DClickEvent: { elementId: WebElementId; seq: number } | null;
  onSelectElement: (elementId: WebElementId) => void;
}

type DemoPhase = 'explore' | 'activity' | 'result';

export function WebDevelopmentPanelUI({
  selectedElement,
  last3DClickEvent,
  onSelectElement,
}: WebDevelopmentPanelUIProps) {
  const [phase, setPhase] = useState<DemoPhase>('explore');
  const [exploredIds, setExploredIds] = useState<WebElementId[]>(['header']);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, WebElementId>>({});

  const activeInfo =
    WEB_DEV_ELEMENTS.find((item) => item.id === selectedElement) ?? WEB_DEV_ELEMENTS[0];
  const currentQuestion = WEB_DEV_QUIZ_QUESTIONS[questionIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  // Register exploration whenever an element is selected in explore phase
  const handleExploreSelect = (id: WebElementId) => {
    onSelectElement(id);
    setExploredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  // Answer current quiz question
  const handleAnswerSelect = (id: WebElementId) => {
    if (!currentQuestion || answers[currentQuestion.id]) return;
    onSelectElement(id);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: id,
    }));
  };

  // React to direct 3D block clicks from the scene
  useEffect(() => {
    if (!last3DClickEvent) return;
    const { elementId } = last3DClickEvent;
    if (phase === 'explore') {
      setExploredIds((prev) => (prev.includes(elementId) ? prev : [...prev, elementId]));
    } else if (phase === 'activity' && currentQuestion && !answers[currentQuestion.id]) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: elementId,
      }));
    }
  }, [last3DClickEvent]); // eslint-disable-line react-hooks/exhaustive-deps

  const correctCount = WEB_DEV_QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctElementId,
  ).length;

  const handleRestart = () => {
    setPhase('explore');
    setExploredIds(['header']);
    setQuestionIndex(0);
    setAnswers({});
    onSelectElement('header');
  };

  const handleNextQuestion = () => {
    if (questionIndex < WEB_DEV_QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setPhase('result');
    }
  };

  return (
    <div className="space-y-3">
      {/* Cabecera pedagógica común + indicador de fase */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-sm font-bold text-white">
            Construye una página web · 4 partes básicas
          </p>
          <p className="text-xs text-slate-300">
            {phase === 'explore' &&
              'Pulsa cada bloque en el esquema o en el modelo 3D para ver su función y código HTML.'}
            {phase === 'activity' &&
              'Responde eligiendo el botón correcto o haciendo clic directamente en el bloque 3D.'}
            {phase === 'result' &&
              'Revisa tu resultado y repite la práctica siempre que quieras.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className={phase === 'explore' ? 'text-[#22D3EE]' : 'text-slate-400'}>
            1. Exploración
          </span>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span className={phase === 'activity' ? 'text-[#22D3EE]' : 'text-slate-400'}>
            2. Actividad
          </span>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span className={phase === 'result' ? 'text-[#22D3EE]' : 'text-slate-400'}>
            3. Resultado
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="ml-1 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Volver a empezar
          </button>
        </div>
      </div>

      {/* FASE 1: EXPLORACIÓN */}
      {phase === 'explore' && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Esquema visual interactivo de la página */}
          <div className="space-y-2 lg:col-span-5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Partes de la página</span>
              <span className="tabular-nums text-[#22D3EE]">
                Exploradas: {exploredIds.length} / {WEB_DEV_ELEMENTS.length}
              </span>
            </div>

            <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#070F1F] p-2.5">
              {WEB_DEV_ELEMENTS.map((el) => {
                const isSelected = selectedElement === el.id;
                const isVisited = exploredIds.includes(el.id);
                return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => handleExploreSelect(el.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#22D3EE] bg-[#132342] text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-200 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-semibold">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: el.colorHex }}
                      />
                      {el.name}
                      <code className="font-mono text-[11px] text-[#22D3EE]">{el.tag}</code>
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

          {/* Explicación + código HTML sencillo */}
          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 sm:grid-cols-12 lg:col-span-7">
            <div className="sm:col-span-7">
              <p className="text-[11px] font-semibold text-[#22D3EE]">
                Elemento seleccionado · {activeInfo.tag}
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">
                {activeInfo.name}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                {activeInfo.explanation}
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#040914] p-2.5 sm:col-span-5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                <Code2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                Ejemplo HTML
              </div>
              <pre className="mt-1.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-cyan-200">
                <code>{activeInfo.htmlExample}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* FASE 2: ACTIVIDAD DE IDENTIFICACIÓN */}
      {phase === 'activity' && currentQuestion && (
        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-400">
            <span className="tabular-nums text-[#22D3EE]">
              Pregunta {questionIndex + 1} de {WEB_DEV_QUIZ_QUESTIONS.length}
            </span>
            <button
              type="button"
              onClick={() => setPhase('explore')}
              className="text-slate-300 underline-offset-2 hover:text-white hover:underline cursor-pointer"
            >
              Volver a revisar los 4 bloques
            </button>
          </div>

          <p className="mt-1.5 font-display text-sm font-bold text-white">
            {currentQuestion.prompt}
          </p>

          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {WEB_DEV_ELEMENTS.map((el) => {
              const isChosen = currentAnswer === el.id;
              const isCorrectChoice = el.id === currentQuestion.correctElementId;
              let btnStyle =
                'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
              if (currentAnswer) {
                if (isCorrectChoice) {
                  btnStyle = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                } else if (isChosen) {
                  btnStyle = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                } else {
                  btnStyle = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
              }

              return (
                <button
                  key={el.id}
                  type="button"
                  disabled={Boolean(currentAnswer)}
                  onClick={() => handleAnswerSelect(el.id)}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="block">{el.name}</span>
                  <span className="font-mono text-[10px] opacity-80">{el.tag}</span>
                </button>
              );
            })}
          </div>

          {currentAnswer && (
            <div className="mt-3 flex flex-col justify-between gap-2.5 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2 text-xs">
                {currentAnswer === currentQuestion.correctElementId ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                )}
                <p className="leading-relaxed text-slate-200">
                  <strong className="text-white">
                    {currentAnswer === currentQuestion.correctElementId
                      ? '¡Correcto! '
                      : 'Casi: '}
                  </strong>
                  {currentQuestion.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
              >
                {questionIndex < WEB_DEV_QUIZ_QUESTIONS.length - 1
                  ? 'Siguiente pregunta'
                  : 'Ver resultado final'}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* FASE 3: RESULTADO Y CORRECCIÓN */}
      {phase === 'result' && (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#070F1F] p-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-2 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold text-[#22D3EE]">Actividad completada</p>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {correctCount} / {WEB_DEV_QUIZ_QUESTIONS.length} aciertos
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {correctCount === WEB_DEV_QUIZ_QUESTIONS.length
                  ? 'Excelente: ya reconoces las cuatro partes esenciales que estructuran una página web.'
                  : 'Buen avance: revisa las explicaciones de la derecha y vuelve a intentarlo cuando quieras.'}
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
            {WEB_DEV_QUIZ_QUESTIONS.map((q) => {
              const userAns = answers[q.id];
              const isOk = userAns === q.correctElementId;
              const rightEl = WEB_DEV_ELEMENTS.find((e) => e.id === q.correctElementId);
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-semibold text-white">
                    {isOk ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    )}
                    <span>
                      {rightEl?.name} <code className="text-[#22D3EE]">{rightEl?.tag}</code>
                    </span>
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
