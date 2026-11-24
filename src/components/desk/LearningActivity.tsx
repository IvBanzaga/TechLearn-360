import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Eye,
  LayoutGrid,
  Lock,
  Mail,
  RefreshCw,
  RotateCcw,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ACTIVITY_CATALOG,
  AI_QUERIES,
  CYBER_PASSWORD_CASES,
  CYBER_PHISHING_CASES,
  CYBER_RISK_SCENARIOS,
  EXPLORER_MOBILE_PARTS,
  EXPLORER_MOBILE_QUIZ,
  EXPLORER_NETWORK_PARTS,
  EXPLORER_NETWORK_QUIZ,
  EXPLORER_PC_PARTS,
  EXPLORER_PC_QUIZ,
  HTML_VS_CSS_QUESTIONS,
  WEB_PARTS,
  WEB_PARTS_QUIZ,
  type ActivityId,
} from '../../data/workDeskContent';
import type { ExplorerModelId, WebElementId } from '../../data/workDeskTypes';

interface LearningActivityProps {
  activityId: ActivityId;
  selectedWebElement: WebElementId;
  selectedExplorerPart: string;
  lastWeb3DClick: { elementId: WebElementId; seq: number } | null;
  lastExplorer3DClick: { partId: string; seq: number } | null;
  onSelectWebElement: (id: WebElementId) => void;
  onSelectExplorerModel: (model: ExplorerModelId) => void;
  onSelectExplorerPart: (partId: string) => void;
  onRotateModelLeft: () => void;
  onRotateModelRight: () => void;
  onZoomModelIn: () => void;
  onZoomModelOut: () => void;
  onResetModelTransform: () => void;
  onCompleteActivity: (activityId: ActivityId, score: number, maxScore: number) => void;
  onBackToActivities: () => void;
  onBackToBoard: () => void;
}

type ActivityStage = 'guided' | 'practice' | 'result';

export function LearningActivity({
  activityId,
  selectedWebElement,
  selectedExplorerPart,
  lastWeb3DClick,
  lastExplorer3DClick,
  onSelectWebElement,
  onSelectExplorerModel,
  onSelectExplorerPart,
  onRotateModelLeft,
  onRotateModelRight,
  onZoomModelIn,
  onZoomModelOut,
  onResetModelTransform,
  onCompleteActivity,
  onBackToActivities,
  onBackToBoard,
}: LearningActivityProps) {
  const meta = ACTIVITY_CATALOG.find((a) => a.id === activityId) ?? ACTIVITY_CATALOG[0];
  const [stage, setStage] = useState<ActivityStage>('guided');
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [finalScore, setFinalScore] = useState(0);

  // Web Visual Block Builder state
  const [builderBlocks, setBuilderBlocks] = useState<Record<WebElementId, boolean>>({
    header: true,
    nav: false,
    content: true,
    footer: false,
  });
  const [builderTitle, setBuilderTitle] = useState('Mi primera web');
  const [builderAccent, setBuilderAccent] = useState<'#2563EB' | '#06B6D4' | '#7C3AED'>('#2563EB');

  // HTML vs CSS guided toggle
  const [previewWithCss, setPreviewWithCss] = useState(true);

  // AI selected query
  const [selectedAiQueryId, setSelectedAiQueryId] = useState(AI_QUERIES[0].id);

  // Reset internal state when switching activity
  const resetActivityState = () => {
    setStage('guided');
    setStepIdx(0);
    setAnswers({});
    setFinalScore(0);
    setBuilderBlocks({ header: true, nav: false, content: true, footer: false });
    setBuilderTitle('Mi primera web');
    setBuilderAccent('#2563EB');
    setPreviewWithCss(true);
    setSelectedAiQueryId(AI_QUERIES[0].id);
  };

  useEffect(() => {
    resetActivityState();
    if (activityId === 'exp-pc') {
      onSelectExplorerModel('pc');
      onSelectExplorerPart('cpu');
    } else if (activityId === 'exp-mobile') {
      onSelectExplorerModel('mobile');
      onSelectExplorerPart('display');
    } else if (activityId === 'exp-network') {
      onSelectExplorerModel('network');
      onSelectExplorerPart('router');
    }
  }, [activityId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle 3D block clicks during web-parts quiz
  useEffect(() => {
    if (!lastWeb3DClick || activityId !== 'web-parts' || stage !== 'practice') return;
    const q = WEB_PARTS_QUIZ[stepIdx];
    if (q && answers[q.id] === undefined) {
      setAnswers((prev) => ({ ...prev, [q.id]: lastWeb3DClick.elementId }));
    }
  }, [lastWeb3DClick]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle 3D part clicks during Explorer 3D quizzes
  useEffect(() => {
    if (!lastExplorer3DClick || stage !== 'practice') return;
    const quiz =
      activityId === 'exp-pc'
        ? EXPLORER_PC_QUIZ
        : activityId === 'exp-mobile'
          ? EXPLORER_MOBILE_QUIZ
          : activityId === 'exp-network'
            ? EXPLORER_NETWORK_QUIZ
            : null;
    if (!quiz) return;
    const q = quiz[stepIdx];
    if (q && answers[q.id] === undefined) {
      setAnswers((prev) => ({ ...prev, [q.id]: lastExplorer3DClick.partId }));
    }
  }, [lastExplorer3DClick]); // eslint-disable-line react-hooks/exhaustive-deps

  const finishActivity = (score: number, maxScore: number) => {
    setFinalScore(score);
    setStage('result');
    onCompleteActivity(activityId, score, maxScore);
  };

  // Common 7-step visual trail bar
  const renderStepRibbon = () => (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
        <span className={stage === 'guided' ? 'text-[#22D3EE]' : 'text-slate-400'}>
          1-3. Presentación y guía
        </span>
        <span className="text-white/25" aria-hidden="true">·</span>
        <span className={stage === 'practice' ? 'text-[#22D3EE]' : 'text-slate-400'}>
          4-5. Práctica y corrección
        </span>
        <span className="text-white/25" aria-hidden="true">·</span>
        <span className={stage === 'result' ? 'text-[#22D3EE]' : 'text-slate-400'}>
          6-7. Resultado y tablero
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={onBackToActivities}
          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          Actividades
        </button>
        <button
          type="button"
          onClick={resetActivityState}
          className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:bg-white/[0.12] cursor-pointer"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          Restablecer actividad
        </button>
      </div>
    </div>
  );

  // Common presentation + brief instructions header
  const renderBriefHeader = () => (
    <div className="rounded-xl border border-white/10 bg-[#070F1F] px-3.5 py-2.5">
      <p className="font-display text-sm font-bold text-white">{meta.title}</p>
      <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
        {meta.presentation} <span className="text-[#22D3EE]">{meta.instructions}</span>
      </p>
    </div>
  );

  // Common Step 6 & 7: Result + Return to Board
  const renderResultView = (summaryText: string) => (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-400/35 bg-[#070F1F] p-4 sm:flex-row sm:items-center">
      <div>
        <p className="text-[11px] font-semibold text-emerald-300">
          Actividad completada y guardada en Mi aprendizaje
        </p>
        <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
          Resultado: {finalScore} / {meta.maxScore} aciertos
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">{summaryText}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={resetActivityState}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.12] cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Repetir actividad
        </button>
        <button
          type="button"
          onClick={onBackToBoard}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#06B6D4] px-4 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          Volver al tablero
        </button>
      </div>
    </div>
  );

  /* =====================================================================
   * 1. WEB PARTS (IDENTIFICAR PARTES HTML)
   * ===================================================================== */
  if (activityId === 'web-parts') {
    const activePart = WEB_PARTS.find((p) => p.id === selectedWebElement) ?? WEB_PARTS[0];
    const q = WEB_PARTS_QUIZ[stepIdx];
    const userAns = q ? (answers[q.id] as WebElementId | undefined) : undefined;

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage === 'guided' && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="space-y-1.5 lg:col-span-5">
              {WEB_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => onSelectWebElement(part.id)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    selectedWebElement === part.id
                      ? 'border-[#22D3EE] bg-[#132547] text-white'
                      : 'border-white/10 bg-[#070F1F] text-slate-200 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: part.colorHex }} />
                    {part.name}
                    <code className="font-mono text-[11px] text-[#22D3EE]">{part.tag}</code>
                  </span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setStage('practice');
                  setStepIdx(0);
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
              >
                Iniciar ejercicio práctico
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 sm:grid-cols-12 lg:col-span-7">
              <div className="sm:col-span-7">
                <p className="text-[11px] font-semibold text-[#22D3EE]">{activePart.tag}</p>
                <p className="mt-0.5 font-display text-sm font-bold text-white">{activePart.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                  {activePart.explanation}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#040914] p-2.5 sm:col-span-5">
                <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                  <Code2 className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  Código HTML
                </p>
                <pre className="mt-1.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-cyan-200">
                  <code>{activePart.htmlSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        )}

        {stage === 'practice' && q && (
          <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
            <p className="text-[11px] font-semibold tabular-nums text-[#22D3EE]">
              Pregunta {stepIdx + 1} de {WEB_PARTS_QUIZ.length} · Puedes pulsar un botón o el bloque 3D sobre la mesa
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white">{q.prompt}</p>

            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {WEB_PARTS.map((part) => {
                const isChosen = userAns === part.id;
                const isRight = part.id === q.correctId;
                let cls = 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
                if (userAns) {
                  if (isRight) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                  else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                  else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
                return (
                  <button
                    key={part.id}
                    type="button"
                    disabled={Boolean(userAns)}
                    onClick={() => {
                      onSelectWebElement(part.id);
                      setAnswers((prev) => ({ ...prev, [q.id]: part.id }));
                    }}
                    className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {part.name} <span className="block font-mono text-[10px] opacity-80">{part.tag}</span>
                  </button>
                );
              })}
            </div>

            {userAns && (
              <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-200">
                  <strong className="text-white">
                    {userAns === q.correctId ? '¡Correcto! ' : 'Revisa este bloque: '}
                  </strong>
                  {q.explanation}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx < WEB_PARTS_QUIZ.length - 1) {
                      setStepIdx((prev) => prev + 1);
                    } else {
                      const score = WEB_PARTS_QUIZ.filter(
                        (item) => answers[item.id] === item.correctId,
                      ).length;
                      finishActivity(score, WEB_PARTS_QUIZ.length);
                    }
                  }}
                  className="shrink-0 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                >
                  {stepIdx < WEB_PARTS_QUIZ.length - 1 ? 'Siguiente' : 'Ver resultado'}
                </button>
              </div>
            )}
          </div>
        )}

        {stage === 'result' &&
          renderResultView(
            'Ya sabes identificar la cabecera, la navegación, el contenido principal y el pie de una página HTML.',
          )}
      </div>
    );
  }

  /* =====================================================================
   * 2. WEB VISUAL BLOCK BUILDER (CONSTRUIR PÁGINA CON VISTA PREVIA)
   * ===================================================================== */
  if (activityId === 'web-builder') {
    const activeBlockCount = Object.values(builderBlocks).filter(Boolean).length;

    const evaluateBuilder = () => {
      let score = 0;
      if (builderBlocks.header) score += 1;
      if (builderBlocks.nav) score += 1;
      if (builderBlocks.content) score += 1;
      if (builderBlocks.footer) score += 1;
      finishActivity(score, 4);
    };

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage !== 'result' ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            {/* Controles de bloques visuales */}
            <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-5">
              <p className="text-[11px] font-semibold text-[#22D3EE]">
                Activa los 4 bloques para completar tu página ({activeBlockCount}/4 activos)
              </p>

              <div className="grid grid-cols-2 gap-1.5">
                {WEB_PARTS.map((part) => {
                  const enabled = builderBlocks[part.id];
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => {
                        onSelectWebElement(part.id);
                        setBuilderBlocks((prev) => ({ ...prev, [part.id]: !prev[part.id] }));
                        setStage('practice');
                      }}
                      className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        enabled
                          ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100'
                          : 'border-white/12 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                      }`}
                    >
                      <span>{part.name}</span>
                      {enabled && <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="text-[11px] text-slate-300">
                  Título visible
                  <input
                    type="text"
                    value={builderTitle}
                    onChange={(e) => {
                      setBuilderTitle(e.target.value);
                      setStage('practice');
                    }}
                    maxLength={32}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#040914] px-2.5 py-1.5 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
                  />
                </label>

                <div className="text-[11px] text-slate-300">
                  Color principal
                  <div className="mt-1.5 flex items-center gap-2">
                    {(['#2563EB', '#06B6D4', '#7C3AED'] as const).map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        aria-label={`Color ${hex}`}
                        onClick={() => {
                          setBuilderAccent(hex);
                          setStage('practice');
                        }}
                        className={`h-6 w-6 rounded-md border-2 cursor-pointer ${
                          builderAccent === hex ? 'border-white scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={evaluateBuilder}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
              >
                Comprobar mi página
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Vista previa en tiempo real */}
            <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-7">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Vista previa en vivo
                </span>
                <span>Cambios inmediatos</span>
              </div>

              <div className="mt-2 space-y-1.5 rounded-lg border border-white/15 bg-white p-2.5 text-[#0B162C]">
                {builderBlocks.header ? (
                  <div
                    className="rounded-md px-3 py-2 text-white"
                    style={{ backgroundColor: builderAccent }}
                  >
                    <p className="font-display text-sm font-bold">
                      {builderTitle.trim() || 'Mi primera web'}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-[11px] text-slate-400">
                    Cabecera (&lt;header&gt;) sin añadir
                  </div>
                )}

                {builderBlocks.nav ? (
                  <div className="flex gap-3 rounded-md bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700">
                    <span>Inicio</span>
                    <span>Cursos</span>
                    <span>Contacto</span>
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-[11px] text-slate-400">
                    Menú de navegación (&lt;nav&gt;) sin añadir
                  </div>
                )}

                {builderBlocks.content ? (
                  <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5">
                    <p className="text-xs font-bold text-[#0B162C]">Bienvenido a tu espacio web</p>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      Este bloque principal muestra los contenidos y actividades clave de tu sitio.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-slate-300 px-3 py-2 text-[11px] text-slate-400">
                    Contenido principal (&lt;main&gt;) sin añadir
                  </div>
                )}

                {builderBlocks.footer ? (
                  <div className="rounded-md bg-[#0B162C] px-3 py-1.5 text-[10px] text-slate-300">
                    © {builderTitle.trim() || 'TechLearn 360'} · Aviso legal y contacto
                  </div>
                ) : (
                  <div className="rounded-md border border-dashed border-slate-300 px-3 py-1.5 text-[11px] text-slate-400">
                    Pie de página (&lt;footer&gt;) sin añadir
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          renderResultView(
            finalScore === 4
              ? '¡Estructura completa! Tu página cuenta con cabecera, menú, contenido principal y pie.'
              : `Tu diseño incluyó ${finalScore} de los 4 bloques recomendados. Puedes repetirla y activar los que faltaron.`,
          )
        )}
      </div>
    );
  }

  /* =====================================================================
   * 3. HTML VS CSS RECOGNITION
   * ===================================================================== */
  if (activityId === 'web-html-css') {
    const q = HTML_VS_CSS_QUESTIONS[stepIdx];
    const userAns = q ? (answers[q.id] as 'HTML' | 'CSS' | undefined) : undefined;

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage === 'guided' && (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
              <div>
                <p className="text-xs font-bold text-white">Diferencia práctica en un clic</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  <strong className="text-[#22D3EE]">HTML</strong> crea el contenido (títulos,
                  textos, botones). <strong className="text-[#C4B5FD]">CSS</strong> aplica colores,
                  espaciado, bordes y diseño.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewWithCss((prev) => !prev)}
                  className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/[0.12] cursor-pointer"
                >
                  {previewWithCss ? 'Ver solo HTML (sin CSS)' : 'Activar estilos CSS'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStage('practice');
                    setStepIdx(0);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 py-1.5 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                >
                  Ir al ejercicio
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
              <p className="text-[11px] font-semibold text-[#22D3EE]">
                {previewWithCss ? 'Con HTML + CSS aplicados' : 'Solo estructura HTML sin estilos'}
              </p>
              {previewWithCss ? (
                <div className="mt-2 rounded-xl border border-[#22D3EE]/40 bg-gradient-to-r from-[#132547] to-[#1D173A] p-3">
                  <p className="font-display text-sm font-bold text-white">Tarjeta estilizada</p>
                  <p className="mt-1 text-xs text-slate-200">
                    CSS aporta color, contraste, tipografía y espaciado cómodo.
                  </p>
                  <span className="mt-2 inline-block rounded-lg bg-[#06B6D4] px-3 py-1 text-xs font-bold text-[#070F1F]">
                    Botón destacado
                  </span>
                </div>
              ) : (
                <div className="mt-2 bg-white p-2.5 font-serif text-xs text-black">
                  <p className="font-bold">Tarjeta estilizada</p>
                  <p>Sin CSS solo ves texto plano y un botón básico del navegador.</p>
                  <span className="mt-1 inline-block border border-black bg-slate-200 px-1.5 py-0.5">
                    Botón destacado
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {stage === 'practice' && q && (
          <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
            <p className="text-[11px] font-semibold tabular-nums text-[#22D3EE]">
              Caso {stepIdx + 1} de {HTML_VS_CSS_QUESTIONS.length} · ¿Corresponde a HTML o a CSS?
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white">{q.statement}</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 max-w-md">
              {(['HTML', 'CSS'] as const).map((opt) => {
                const isChosen = userAns === opt;
                const isRight = q.answer === opt;
                let cls = 'border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.12]';
                if (userAns) {
                  if (isRight) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                  else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                  else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={Boolean(userAns)}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {userAns && (
              <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-200">
                  <strong className="text-white">
                    {userAns === q.answer ? '¡Correcto! ' : 'Respuesta correcta: ' + q.answer + '. '}
                  </strong>
                  {q.explanation}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx < HTML_VS_CSS_QUESTIONS.length - 1) setStepIdx((p) => p + 1);
                    else {
                      const score = HTML_VS_CSS_QUESTIONS.filter(
                        (item) => answers[item.id] === item.answer,
                      ).length;
                      finishActivity(score, HTML_VS_CSS_QUESTIONS.length);
                    }
                  }}
                  className="shrink-0 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                >
                  {stepIdx < HTML_VS_CSS_QUESTIONS.length - 1 ? 'Siguiente' : 'Ver resultado'}
                </button>
              </div>
            )}
          </div>
        )}

        {stage === 'result' &&
          renderResultView(
            'Distingues con claridad qué elementos estructuran la web (HTML) y cuáles definen su diseño visual (CSS).',
          )}
      </div>
    );
  }

  /* =====================================================================
   * 4. AI LOCAL ASSISTANT (3 CONSULTAS + COMPRENSIÓN)
   * ===================================================================== */
  if (activityId === 'ai-assistant') {
    const activeQ = AI_QUERIES.find((item) => item.id === selectedAiQueryId) ?? AI_QUERIES[0];
    const activeAns = answers[activeQ.id] as number | undefined;
    const completedAll = AI_QUERIES.every((item) => answers[item.id] !== undefined);

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage !== 'result' ? (
          <>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {AI_QUERIES.map((qItem, idx) => {
                const isSelected = qItem.id === selectedAiQueryId;
                const isDone = answers[qItem.id] !== undefined;
                return (
                  <button
                    key={qItem.id}
                    type="button"
                    onClick={() => setSelectedAiQueryId(qItem.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#8B5CF6] bg-[#1D173A] text-white'
                        : 'border-white/10 bg-[#070F1F] text-slate-200 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>
                      {idx + 1}. {qItem.question}
                    </span>
                    {isDone && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
              <div className="space-y-2 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C4B5FD]">
                  <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                  Asistente local · {activeQ.conceptTag}
                </p>
                <p className="text-xs leading-relaxed text-slate-100">{activeQ.answer}</p>
                <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#151230] p-2.5 text-xs text-slate-200">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-[#C4B5FD]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Ejemplo práctico
                  </p>
                  <p className="mt-1 leading-relaxed">{activeQ.example}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
                <div>
                  <p className="text-[11px] font-semibold text-[#22D3EE]">Comprobación rápida</p>
                  <p className="mt-1 text-xs font-semibold text-white">{activeQ.checkPrompt}</p>
                  <div className="mt-2 space-y-1.5">
                    {activeQ.options.map((opt, idx) => {
                      const isChosen = activeAns === idx;
                      const isRight = idx === activeQ.correctIndex;
                      let cls = 'border-white/12 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
                      if (activeAns !== undefined) {
                        if (isRight) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                        else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                        else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={activeAns !== undefined}
                          onClick={() => {
                            setStage('practice');
                            setAnswers((prev) => ({ ...prev, [activeQ.id]: idx }));
                          }}
                          className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeAns !== undefined && (
                  <div className="mt-2.5 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
                    <p className="text-[11px] text-slate-200">{activeQ.explanation}</p>
                    {completedAll && (
                      <button
                        type="button"
                        onClick={() => {
                          const score = AI_QUERIES.filter(
                            (item) => answers[item.id] === item.correctIndex,
                          ).length;
                          finishActivity(score, AI_QUERIES.length);
                        }}
                        className="shrink-0 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#6D28D9] cursor-pointer"
                      >
                        Finalizar actividad
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          renderResultView(
            'Has completado las tres consultas del asistente educativo local sobre fundamentos de IA y modelos de lenguaje.',
          )
        )}
      </div>
    );
  }

  /* =====================================================================
   * 5. CYBERSECURITY: PHISHING / PASSWORDS / RISKS
   * ===================================================================== */
  if (activityId === 'cyber-phishing') {
    const item = CYBER_PHISHING_CASES[stepIdx];
    const userAns = item ? (answers[item.id] as 'legitimate' | 'suspicious' | undefined) : undefined;
    const isRight =
      userAns !== undefined &&
      ((item.isSuspicious && userAns === 'suspicious') ||
        (!item.isSuspicious && userAns === 'legitimate'));

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage !== 'result' && item ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="rounded-xl border border-white/15 bg-[#070F1F] p-3 lg:col-span-6">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#22D3EE]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label} ({stepIdx + 1}/{CYBER_PHISHING_CASES.length})
              </p>
              <p className="mt-2 text-xs text-slate-300">
                <strong className="text-white">Remitente: </strong>
                <span className="font-mono text-[11px] text-cyan-200">{item.sender}</span>
              </p>
              <p className="mt-1 text-xs text-slate-300">
                <strong className="text-white">Asunto: </strong>
                {item.subject}
              </p>
              <p className="mt-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs leading-relaxed text-slate-200">
                {item.body}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
              {!userAns ? (
                <div className="space-y-3">
                  <p className="font-display text-sm font-bold text-white">
                    ¿Este correo simulado es legítimo o sospechoso?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setStage('practice');
                        setAnswers((prev) => ({ ...prev, [item.id]: 'legitimate' }));
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3 py-2.5 text-xs font-bold text-emerald-100 hover:bg-emerald-500/25 cursor-pointer"
                    >
                      <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                      Es legítimo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStage('practice');
                        setAnswers((prev) => ({ ...prev, [item.id]: 'suspicious' }));
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/55 bg-amber-500/20 px-3 py-2.5 text-xs font-bold text-amber-100 hover:bg-amber-500/30 cursor-pointer"
                    >
                      <ShieldAlert className="h-4 w-4 text-amber-300" aria-hidden="true" />
                      Es sospechoso
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    {isRight ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    )}
                    <span>
                      {isRight ? '¡Acierto!' : 'Revisa las señales de este ejemplo:'}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-xs text-slate-300">
                    {item.signals.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      if (stepIdx < CYBER_PHISHING_CASES.length - 1) setStepIdx((p) => p + 1);
                      else {
                        const score = CYBER_PHISHING_CASES.filter((c) => {
                          const a = answers[c.id];
                          return c.isSuspicious ? a === 'suspicious' : a === 'legitimate';
                        }).length;
                        finishActivity(score, CYBER_PHISHING_CASES.length);
                      }
                    }}
                    className="rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                  >
                    {stepIdx < CYBER_PHISHING_CASES.length - 1 ? 'Siguiente correo' : 'Ver resultado'}
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          renderResultView(
            'Has analizado los tres correos ficticios y repasado cómo detectar remitentes falsos, urgencia y enlaces inseguros.',
          )
        )}
      </div>
    );
  }

  if (activityId === 'cyber-passwords') {
    const item = CYBER_PASSWORD_CASES[stepIdx];
    const chosenIdx = item ? (answers[item.id] as number | undefined) : undefined;

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage !== 'result' && item ? (
          <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold tabular-nums text-[#22D3EE]">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Reto {stepIdx + 1} de {CYBER_PASSWORD_CASES.length}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white">{item.prompt}</p>

            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {item.options.map((opt, idx) => {
                const isChosen = chosenIdx === idx;
                let cls = 'border-white/12 bg-white/[0.04] text-slate-100 hover:bg-white/[0.1]';
                if (chosenIdx !== undefined) {
                  if (opt.isSafe) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                  else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                  else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={chosenIdx !== undefined}
                    onClick={() => {
                      setStage('practice');
                      setAnswers((prev) => ({ ...prev, [item.id]: idx }));
                    }}
                    className={`rounded-xl border p-3 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span className="font-mono">{opt.value}</span>
                    {chosenIdx !== undefined && (
                      <p className="mt-1.5 font-sans text-[11px] font-normal opacity-90">{opt.note}</p>
                    )}
                  </button>
                );
              })}
            </div>

            {chosenIdx !== undefined && (
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx < CYBER_PASSWORD_CASES.length - 1) setStepIdx((p) => p + 1);
                    else {
                      const score = CYBER_PASSWORD_CASES.filter((c) => {
                        const a = answers[c.id] as number | undefined;
                        return a !== undefined && c.options[a]?.isSafe;
                      }).length;
                      finishActivity(score, CYBER_PASSWORD_CASES.length);
                    }
                  }}
                  className="rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                >
                  {stepIdx < CYBER_PASSWORD_CASES.length - 1 ? 'Siguiente reto' : 'Ver resultado'}
                </button>
              </div>
            )}
          </div>
        ) : (
          renderResultView(
            'Has repasado los criterios esenciales de una contraseña robusta y la importancia de usar claves únicas con 2FA.',
          )
        )}
      </div>
    );
  }

  if (activityId === 'cyber-risks') {
    const item = CYBER_RISK_SCENARIOS[stepIdx];
    const chosenIdx = item ? (answers[item.id] as number | undefined) : undefined;

    return (
      <div className="space-y-3">
        {renderStepRibbon()}
        {renderBriefHeader()}

        {stage !== 'result' && item ? (
          <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
            <p className="text-[11px] font-semibold tabular-nums text-[#22D3EE]">
              Situación {stepIdx + 1} de {CYBER_RISK_SCENARIOS.length}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white">{item.situation}</p>
            <div className="mt-2.5 space-y-1.5">
              {item.options.map((opt, idx) => {
                const isChosen = chosenIdx === idx;
                const isRight = idx === item.correctIndex;
                let cls = 'border-white/12 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
                if (chosenIdx !== undefined) {
                  if (isRight) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                  else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                  else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={chosenIdx !== undefined}
                    onClick={() => {
                      setStage('practice');
                      setAnswers((prev) => ({ ...prev, [item.id]: idx }));
                    }}
                    className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {chosenIdx !== undefined && (
              <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-200">{item.explanation}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx < CYBER_RISK_SCENARIOS.length - 1) setStepIdx((p) => p + 1);
                    else {
                      const score = CYBER_RISK_SCENARIOS.filter(
                        (c) => answers[c.id] === c.correctIndex,
                      ).length;
                      finishActivity(score, CYBER_RISK_SCENARIOS.length);
                    }
                  }}
                  className="shrink-0 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
                >
                  {stepIdx < CYBER_RISK_SCENARIOS.length - 1 ? 'Siguiente situación' : 'Ver resultado'}
                </button>
              </div>
            )}
          </div>
        ) : (
          renderResultView(
            'Has identificado cómo actuar con seguridad ante redes Wi-Fi públicas, memorias USB desconocidas y avisos falsos.',
          )
        )}
      </div>
    );
  }

  /* =====================================================================
   * 6. EXPLORATION 3D (PC, MOBILE, NETWORK)
   * ===================================================================== */
  const explorerParts =
    activityId === 'exp-pc'
      ? EXPLORER_PC_PARTS
      : activityId === 'exp-mobile'
        ? EXPLORER_MOBILE_PARTS
        : EXPLORER_NETWORK_PARTS;

  const explorerQuiz =
    activityId === 'exp-pc'
      ? EXPLORER_PC_QUIZ
      : activityId === 'exp-mobile'
        ? EXPLORER_MOBILE_QUIZ
        : EXPLORER_NETWORK_QUIZ;

  const activePart =
    explorerParts.find((p) => p.id === selectedExplorerPart) ?? explorerParts[0];
  const activeQ = explorerQuiz[stepIdx];
  const userAns = activeQ ? (answers[activeQ.id] as string | undefined) : undefined;

  return (
    <div className="space-y-3">
      {renderStepRibbon()}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070F1F] px-3.5 py-2.5">
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold text-white">{meta.title}</p>
          <p className="mt-0.5 text-xs text-slate-300">{meta.instructions}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onRotateModelLeft}
            title="Girar a la izquierda"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.12] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Girar izq.
          </button>
          <button
            type="button"
            onClick={onRotateModelRight}
            title="Girar a la derecha"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.12] cursor-pointer"
          >
            <RotateCw className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Girar der.
          </button>
          <button
            type="button"
            onClick={onZoomModelIn}
            title="Ampliar modelo"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.12] cursor-pointer"
          >
            <ZoomIn className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Ampliar
          </button>
          <button
            type="button"
            onClick={onZoomModelOut}
            title="Alejar modelo"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.12] cursor-pointer"
          >
            <ZoomOut className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Alejar
          </button>
          <button
            type="button"
            onClick={onResetModelTransform}
            title="Restablecer posición 3D"
            className="rounded-lg border border-white/15 bg-white/[0.05] px-2 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-white/[0.12] cursor-pointer"
          >
            Centrar 3D
          </button>
        </div>
      </div>

      {stage === 'guided' && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            <div className="grid grid-cols-2 gap-1.5">
              {explorerParts.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => onSelectExplorerPart(part.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    activePart.id === part.id
                      ? 'border-[#22D3EE] bg-[#132547] text-white'
                      : 'border-white/10 bg-[#070F1F] text-slate-200 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ backgroundColor: part.colorHex }} />
                  {part.shortName}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setStage('practice');
                setStepIdx(0);
              }}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
            >
              Pasar al reto de identificación
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-7">
            <p className="text-[11px] font-semibold text-[#22D3EE]">{activePart.role}</p>
            <p className="mt-0.5 font-display text-sm font-bold text-white">{activePart.name}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{activePart.explanation}</p>
            <p className="mt-1.5 text-[11px] text-slate-400">
              <strong className="text-slate-200">Comparación sencilla: </strong>
              {activePart.analogy}
            </p>
          </div>
        </div>
      )}

      {stage === 'practice' && activeQ && (
        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3.5">
          <p className="text-[11px] font-semibold tabular-nums text-[#22D3EE]">
            Pregunta {stepIdx + 1} de {explorerQuiz.length} · Pulsa un botón o selecciona la pieza en el modelo 3D
          </p>
          <p className="mt-1 font-display text-sm font-bold text-white">{activeQ.prompt}</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {explorerParts.map((part) => {
              const isChosen = userAns === part.id;
              const isRight = part.id === activeQ.correctPartId;
              let cls = 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
              if (userAns) {
                if (isRight) cls = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                else if (isChosen) cls = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                else cls = 'border-white/10 bg-white/[0.02] text-slate-400';
              }
              return (
                <button
                  key={part.id}
                  type="button"
                  disabled={Boolean(userAns)}
                  onClick={() => {
                    onSelectExplorerPart(part.id);
                    setAnswers((prev) => ({ ...prev, [activeQ.id]: part.id }));
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {part.name}
                </button>
              );
            })}
          </div>
          {userAns && (
            <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-200">
                <strong className="text-white">
                  {userAns === activeQ.correctPartId ? '¡Correcto! ' : 'Revisa esta función: '}
                </strong>
                {activeQ.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx < explorerQuiz.length - 1) setStepIdx((p) => p + 1);
                  else {
                    const score = explorerQuiz.filter(
                      (item) => answers[item.id] === item.correctPartId,
                    ).length;
                    finishActivity(score, explorerQuiz.length);
                  }
                }}
                className="shrink-0 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] hover:bg-[#22D3EE] cursor-pointer"
              >
                {stepIdx < explorerQuiz.length - 1 ? 'Siguiente' : 'Ver resultado'}
              </button>
            </div>
          )}
        </div>
      )}

      {stage === 'result' &&
        renderResultView(
          'Has explorado el modelo 3D sobre la mesa e identificado la función de cada elemento.',
        )}
    </div>
  );
}
