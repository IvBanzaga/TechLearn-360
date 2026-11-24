import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Brain,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Mail,
  RotateCcw,
  RotateCw,
  ShieldCheck,
  Trash2,
  TrendingUp,
  X,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HARDWARE_PARTS,
  HARDWARE_QUIZ,
  PHISHING_EMAILS,
  STATIONS_CONFIG,
  WEB_ASSEMBLY_SLOTS,
  WEB_BLOCKS,
  type AulaProgressState,
  type HardwarePartId,
  type StationId,
  type WebBlockId,
} from './aulaConfig';
import {
  aulaAiService,
  type GuidedAiAnswer,
  type GuidedAiQuestion,
  type LearnerLevel,
} from './localAiService';

interface StationPracticeModalProps {
  stationId: StationId;
  selectedWebBlock: WebBlockId;
  selectedHardwarePart: HardwarePartId;
  hardwareExploded: boolean;
  progress: AulaProgressState;
  onClose: () => void;
  onSelectWebBlock: (id: WebBlockId) => void;
  onSelectHardwarePart: (id: HardwarePartId) => void;
  onToggleHardwareExplode: () => void;
  onRotateHardwareLeft: () => void;
  onRotateHardwareRight: () => void;
  onZoomHardwareIn: () => void;
  onZoomHardwareOut: () => void;
  onResetHardwareTransform: () => void;
  onSaveProgress: (
    area: Exclude<StationId, 'progress'>,
    score: number,
    maxScore: number,
  ) => void;
  onResetProgress: () => void;
  onNavigateStation: (stationId: StationId) => void;
}

export function StationPracticeModal({
  stationId,
  selectedWebBlock,
  selectedHardwarePart,
  hardwareExploded,
  progress,
  onClose,
  onSelectWebBlock,
  onSelectHardwarePart,
  onToggleHardwareExplode,
  onRotateHardwareLeft,
  onRotateHardwareRight,
  onZoomHardwareIn,
  onZoomHardwareOut,
  onResetHardwareTransform,
  onSaveProgress,
  onResetProgress,
  onNavigateStation,
}: StationPracticeModalProps) {
  const stationMeta = STATIONS_CONFIG.find((s) => s.id === stationId) ?? STATIONS_CONFIG[0];
  // Las estaciones Web 3D y Hardware 3D se anclan al lateral derecho para seguir viendo y manipulando el objeto 3D
  const isSideDocked = stationId === 'web' || stationId === 'hardware';

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-30 flex p-3 pt-16 pb-20 sm:p-5 sm:pt-18 sm:pb-22 ${
        isSideDocked ? 'items-end justify-end sm:items-center' : 'items-center justify-center'
      }`}
    >
      <section
        aria-label={stationMeta.title}
        className={`pointer-events-auto flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-[#22D3EE]/35 bg-[#071122]/95 text-slate-100 shadow-2xl shadow-black/60 ${
          isSideDocked ? 'max-w-md sm:max-w-[460px]' : 'max-w-2xl'
        }`}
      >
        {/* Cabecera fija del panel de estación */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/10 bg-[#0A1730] px-4 py-3.5 sm:px-5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#22D3EE]">
              {stationMeta.zoneLabel} · Práctica interactiva
            </p>
            <h2 className="mt-0.5 truncate font-display text-base font-bold text-white sm:text-lg">
              {stationMeta.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.14] cursor-pointer"
          >
            <X className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            Volver a la sala
          </button>
        </div>

        {/* Cuerpo desplazable de la estación */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
          {stationId === 'web' && (
            <WebStationPanel
              selectedBlock={selectedWebBlock}
              onSelectBlock={onSelectWebBlock}
              onComplete={(score, maxScore) => onSaveProgress('web', score, maxScore)}
            />
          )}

          {stationId === 'cyber' && (
            <CyberStationPanel
              onComplete={(score, maxScore) => onSaveProgress('cyber', score, maxScore)}
            />
          )}

          {stationId === 'ai' && (
            <AiStationPanel
              onComplete={(score, maxScore) => onSaveProgress('ai', score, maxScore)}
            />
          )}

          {stationId === 'hardware' && (
            <HardwareStationPanel
              selectedPart={selectedHardwarePart}
              exploded={hardwareExploded}
              onSelectPart={onSelectHardwarePart}
              onToggleExplode={onToggleHardwareExplode}
              onRotateLeft={onRotateHardwareLeft}
              onRotateRight={onRotateHardwareRight}
              onZoomIn={onZoomHardwareIn}
              onZoomOut={onZoomHardwareOut}
              onResetTransform={onResetHardwareTransform}
              onComplete={(score, maxScore) => onSaveProgress('hardware', score, maxScore)}
            />
          )}

          {stationId === 'progress' && (
            <ProgressStationPanel
              progress={progress}
              onResetProgress={onResetProgress}
              onNavigateStation={onNavigateStation}
            />
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
 * 1. ESTACIÓN DESARROLLO WEB EN 3D
 * ========================================================================== */
function WebStationPanel({
  selectedBlock,
  onSelectBlock,
  onComplete,
}: {
  selectedBlock: WebBlockId;
  onSelectBlock: (id: WebBlockId) => void;
  onComplete: (score: number, maxScore: number) => void;
}) {
  const [tab, setTab] = useState<'explore' | 'practice'>('explore');
  const [slots, setSlots] = useState<(WebBlockId | '')[]>(['', '', '', '']);
  const [validated, setValidated] = useState(false);

  const activeInfo = WEB_BLOCKS.find((b) => b.id === selectedBlock) ?? WEB_BLOCKS[0];

  const handleAssignSlot = (slotIndex: number, value: WebBlockId | '') => {
    setValidated(false);
    setSlots((prev) => {
      const next = [...prev];
      next[slotIndex] = value;
      return next;
    });
    if (value) onSelectBlock(value);
  };

  const correctCount = WEB_ASSEMBLY_SLOTS.reduce(
    (sum, s) => sum + (slots[s.slotIndex] === s.expectedId ? 1 : 0),
    0,
  );
  const allFilled = slots.every((s) => s !== '');

  const handleValidate = () => {
    setValidated(true);
    onComplete(correctCount, WEB_ASSEMBLY_SLOTS.length);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 rounded-xl border border-white/10 bg-[#0A1730] p-1">
        <button
          type="button"
          onClick={() => setTab('explore')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'explore' ? 'bg-[#06B6D4] text-[#071122]' : 'text-slate-300 hover:text-white'
          }`}
        >
          1. Explorar bloques 3D
        </button>
        <button
          type="button"
          onClick={() => setTab('practice')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'practice' ? 'bg-[#06B6D4] text-[#071122]' : 'text-slate-300 hover:text-white'
          }`}
        >
          2. Ensamblar estructura HTML
        </button>
      </div>

      {tab === 'explore' ? (
        <div className="space-y-3.5">
          <p className="text-xs leading-relaxed text-slate-300">
            Haz clic en los 4 bloques flotantes del mural 3D o selecciónalos aquí para inspeccionar
            su función y su código HTML5 limpio.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {WEB_BLOCKS.map((blk) => {
              const active = blk.id === selectedBlock;
              return (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => onSelectBlock(blk.id)}
                  className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#22D3EE] bg-[#0F2447] text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-[#22D3EE]">{blk.tag}</span>
                  <p className="mt-0.5 text-xs font-semibold text-white">{blk.name}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0B1B36] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-bold text-white">{activeInfo.name}</p>
              <span className="font-mono text-xs font-semibold text-[#22D3EE]">
                {activeInfo.tag}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-cyan-200">{activeInfo.role}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{activeInfo.explanation}</p>

            <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#050C1A] p-3 font-mono text-[11px] leading-relaxed text-cyan-100">
              <code>{activeInfo.code}</code>
            </pre>
          </div>

          <button
            type="button"
            onClick={() => setTab('practice')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06B6D4] px-4 py-2.5 text-xs font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] cursor-pointer"
          >
            Pasar al ejercicio práctico
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          <p className="text-xs leading-relaxed text-slate-300">
            Asigna la etiqueta HTML correcta en cada nivel para ensamblar la página web de arriba
            abajo y valida tu resultado al momento.
          </p>

          <div className="space-y-2.5">
            {WEB_ASSEMBLY_SLOTS.map((slot) => {
              const currentVal = slots[slot.slotIndex];
              const isRight = validated && currentVal === slot.expectedId;
              const isWrong = validated && currentVal !== slot.expectedId;

              return (
                <div
                  key={slot.slotIndex}
                  className={`rounded-xl border p-3 ${
                    isRight
                      ? 'border-emerald-400/50 bg-emerald-950/35'
                      : isWrong
                        ? 'border-rose-400/50 bg-rose-950/35'
                        : 'border-white/10 bg-[#0B1B36]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-white">{slot.label}</p>
                      <p className="text-[11px] text-slate-300">{slot.clue}</p>
                    </div>
                    <select
                      aria-label={slot.label}
                      value={currentVal}
                      onChange={(e) =>
                        handleAssignSlot(slot.slotIndex, e.target.value as WebBlockId | '')
                      }
                      className="rounded-lg border border-white/20 bg-[#050C1A] px-2.5 py-1.5 font-mono text-xs text-cyan-200 focus:border-[#22D3EE] focus:outline-none"
                    >
                      <option value="">Elegir etiqueta...</option>
                      {WEB_BLOCKS.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.tag} · {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {validated && (
                    <p
                      className={`mt-2 text-[11px] font-medium ${
                        isRight ? 'text-emerald-300' : 'text-rose-200'
                      }`}
                    >
                      {isRight
                        ? `Correcto: ${WEB_BLOCKS.find((b) => b.id === slot.expectedId)?.tag} corresponde a este nivel.`
                        : `Pista: aquí corresponde ${WEB_BLOCKS.find((b) => b.id === slot.expectedId)?.tag}.`}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!allFilled}
              onClick={handleValidate}
              className="flex-1 rounded-xl bg-[#06B6D4] px-4 py-2.5 text-xs font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              Validar estructura HTML
            </button>
            <button
              type="button"
              onClick={() => {
                setSlots(['', '', '', '']);
                setValidated(false);
              }}
              className="rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/[0.1] cursor-pointer"
            >
              Reiniciar
            </button>
          </div>

          {validated && (
            <div className="rounded-xl border border-[#22D3EE]/35 bg-[#0A1C3A] p-3.5 text-xs">
              <p className="font-bold text-white tabular-nums">
                Resultado validado: {correctCount} / {WEB_ASSEMBLY_SLOTS.length} bloques correctos
              </p>
              <p className="mt-1 text-slate-300">
                {correctCount === WEB_ASSEMBLY_SLOTS.length
                  ? 'Estructura HTML5 impecable. Tu progreso se ha guardado automáticamente en la Estación Progreso.'
                  : 'Revisa los niveles marcados en rojo y vuelve a intentarlo para perfeccionar la jerarquía.'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 2. ESTACIÓN CIBERSEGURIDAD VISUAL (SIMULADOR DE PHISHING)
 * ========================================================================== */
function CyberStationPanel({
  onComplete,
}: {
  onComplete: (score: number, maxScore: number) => void;
}) {
  const [emailIdx, setEmailIdx] = useState(0);
  const [verdicts, setVerdicts] = useState<Record<string, 'legit' | 'phishing'>>({});
  const [checkedFlags, setCheckedFlags] = useState<Record<string, string[]>>({});
  const [evaluatedIds, setEvaluatedIds] = useState<Record<string, boolean>>({});

  const currentMail = PHISHING_EMAILS[emailIdx];
  const selectedVerdict = verdicts[currentMail.id];
  const selectedFlags = checkedFlags[currentMail.id] ?? [];
  const isEvaluated = Boolean(evaluatedIds[currentMail.id]);

  const toggleFlag = (flagId: string) => {
    if (isEvaluated) return;
    setCheckedFlags((prev) => {
      const list = prev[currentMail.id] ?? [];
      return {
        ...prev,
        [currentMail.id]: list.includes(flagId)
          ? list.filter((id) => id !== flagId)
          : [...list, flagId],
      };
    });
  };

  const handleEvaluateMail = () => {
    if (!selectedVerdict) return;
    const nextEval = { ...evaluatedIds, [currentMail.id]: true };
    setEvaluatedIds(nextEval);

    // Calcular puntuación acumulada de los 3 correos evaluados
    const totalCorrect = PHISHING_EMAILS.reduce((acc, mail) => {
      if (!nextEval[mail.id]) return acc;
      const v = verdicts[mail.id];
      const ok = (mail.isPhishing && v === 'phishing') || (!mail.isPhishing && v === 'legit');
      return acc + (ok ? 1 : 0);
    }, 0);
    onComplete(totalCorrect, PHISHING_EMAILS.length);
  };

  const verdictCorrect =
    isEvaluated &&
    ((currentMail.isPhishing && selectedVerdict === 'phishing') ||
      (!currentMail.isPhishing && selectedVerdict === 'legit'));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-300">
          Inspecciona los 3 correos ficticios, decide si son legítimos o phishing y marca las
          señales de alerta.
        </p>
        <div className="flex gap-1.5">
          {PHISHING_EMAILS.map((m, idx) => {
            const done = Boolean(evaluatedIds[m.id]);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setEmailIdx(idx)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  idx === emailIdx
                    ? 'bg-[#06B6D4] text-[#071122]'
                    : 'border border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/[0.1]'
                }`}
              >
                <Mail className="h-3 w-3" aria-hidden="true" />
                Correo {idx + 1}
                {done && <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tarjeta de correo simulado */}
      <div className="rounded-xl border border-white/15 bg-[#050D1E] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs">
          <div>
            <p className="font-bold text-white">{currentMail.senderName}</p>
            <p className="font-mono text-[11px] text-amber-300">{currentMail.senderEmail}</p>
          </div>
          <span className="text-[11px] text-slate-400">{currentMail.timestamp}</span>
        </div>

        <p className="mt-2.5 text-sm font-bold text-white">{currentMail.subject}</p>

        <div className="mt-2 space-y-2 text-xs leading-relaxed text-slate-300">
          {currentMail.bodyParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-3 rounded-lg border border-cyan-500/30 bg-[#0A1A34] p-2.5">
          <p className="text-xs font-semibold text-[#22D3EE] underline">{currentMail.linkLabel}</p>
          <p className="mt-0.5 break-all font-mono text-[11px] text-slate-400">
            Destino real del enlace: {currentMail.linkUrl}
          </p>
        </div>
      </div>

      {/* Paso 1: Clasificación */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-white">1. ¿Cómo clasificas este mensaje?</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={isEvaluated}
            onClick={() => setVerdicts((prev) => ({ ...prev, [currentMail.id]: 'legit' }))}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedVerdict === 'legit'
                ? 'border-emerald-400 bg-emerald-950/60 text-emerald-200'
                : 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
            }`}
          >
            Correo legítimo
          </button>
          <button
            type="button"
            disabled={isEvaluated}
            onClick={() => setVerdicts((prev) => ({ ...prev, [currentMail.id]: 'phishing' }))}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              selectedVerdict === 'phishing'
                ? 'border-amber-400 bg-amber-950/60 text-amber-200'
                : 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
            }`}
          >
            Sospechoso / Phishing
          </button>
        </div>
      </div>

      {/* Paso 2: Señales de alerta */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-white">2. Señala los indicios que observas:</p>
        <div className="space-y-1.5">
          {currentMail.indicators.map((ind) => {
            const checked = selectedFlags.includes(ind.id);
            return (
              <label
                key={ind.id}
                className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-xs transition-colors ${
                  isEvaluated
                    ? ind.isRealRedFlag
                      ? 'border-emerald-400/45 bg-emerald-950/30'
                      : 'border-white/10 bg-[#0A162D]'
                    : checked
                      ? 'border-[#22D3EE]/60 bg-[#0D2142] cursor-pointer'
                      : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07] cursor-pointer'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={isEvaluated}
                  onChange={() => toggleFlag(ind.id)}
                  className="mt-0.5 accent-[#06B6D4]"
                />
                <div className="space-y-0.5">
                  <span className="font-medium text-slate-100">{ind.label}</span>
                  {isEvaluated && (
                    <p className="text-[11px] leading-relaxed text-slate-300">
                      <span
                        className={`font-semibold ${
                          ind.isRealRedFlag ? 'text-emerald-300' : 'text-slate-400'
                        }`}
                      >
                        {ind.isRealRedFlag ? 'Indicio clave: ' : 'No relevante: '}
                      </span>
                      {ind.explanation}
                    </p>
                  )}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {!isEvaluated ? (
        <button
          type="button"
          disabled={!selectedVerdict}
          onClick={handleEvaluateMail}
          className="w-full rounded-xl bg-[#06B6D4] px-4 py-2.5 text-xs font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
        >
          Comprobar diagnóstico y ver corrección guiada
        </button>
      ) : (
        <div
          className={`rounded-xl border p-3.5 text-xs ${
            verdictCorrect
              ? 'border-emerald-400/45 bg-emerald-950/40'
              : 'border-amber-400/45 bg-amber-950/40'
          }`}
        >
          <div className="flex items-center gap-2 font-bold text-white">
            {verdictCorrect ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-300" aria-hidden="true" />
            )}
            <span>
              {verdictCorrect ? 'Diagnóstico acertado' : 'Conviene revisar este caso'}
            </span>
          </div>
          <p className="mt-1.5 leading-relaxed text-slate-200">{currentMail.verdictSummary}</p>
          {emailIdx < PHISHING_EMAILS.length - 1 && (
            <button
              type="button"
              onClick={() => setEmailIdx((i) => i + 1)}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#06B6D4] px-3 py-1.5 text-xs font-bold text-[#071122] hover:bg-[#22D3EE] cursor-pointer"
            >
              Siguiente correo
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. ESTACIÓN INTELIGENCIA ARTIFICIAL EDUCATIVA (ASISTENTE + LAB DE PROMPTS)
 * ========================================================================== */
function AiStationPanel({
  onComplete,
}: {
  onComplete: (score: number, maxScore: number) => void;
}) {
  const [blockTab, setBlockTab] = useState<'assistant' | 'prompts'>('assistant');
  const [level, setLevel] = useState<LearnerLevel>('inicial');
  const [selectedQ, setSelectedQ] = useState<GuidedAiQuestion['id']>('web');
  const [answer, setAnswer] = useState<GuidedAiAnswer | null>(null);
  const [checkChoice, setCheckChoice] = useState<number | null>(null);
  const [solvedChecks, setSolvedChecks] = useState<Record<string, boolean>>({});

  // Bloque 2: laboratorio de prompts
  const promptChallenge = aulaAiService.getPromptChallenge();
  const [selectedPromptOpt, setSelectedPromptOpt] = useState<string | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [customResult, setCustomResult] = useState<ReturnType<
    typeof aulaAiService.evaluateCustomPrompt
  > | null>(null);

  const questions = aulaAiService.getPreparedQuestions();

  useEffect(() => {
    let active = true;
    aulaAiService.answerQuestion(selectedQ, level).then((res) => {
      if (active) {
        setAnswer(res);
        setCheckChoice(null);
      }
    });
    return () => {
      active = false;
    };
  }, [selectedQ, level]);

  const recordAiScore = (nextChecks: Record<string, boolean>, promptDone: boolean) => {
    const checkPoints = Object.values(nextChecks).filter(Boolean).length;
    const total = Math.min(4, checkPoints + (promptDone ? 1 : 0));
    onComplete(total, 4);
  };

  const handleSelectCheck = (idx: number) => {
    if (!answer) return;
    setCheckChoice(idx);
    if (idx === answer.correctOptionIndex) {
      const next = { ...solvedChecks, [answer.questionId]: true };
      setSolvedChecks(next);
      recordAiScore(next, selectedPromptOpt === 'opt-structured' || (customResult?.score ?? 0) >= 2);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>{aulaAiService.modeLabel} · Arquitectura lista para backend futuro</span>
      </div>

      <div className="flex gap-1.5 rounded-xl border border-white/10 bg-[#0A1730] p-1">
        <button
          type="button"
          onClick={() => setBlockTab('assistant')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            blockTab === 'assistant'
              ? 'bg-[#06B6D4] text-[#071122]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Bloque 1 · Asistente guiado
        </button>
        <button
          type="button"
          onClick={() => setBlockTab('prompts')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            blockTab === 'prompts'
              ? 'bg-[#06B6D4] text-[#071122]'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Bloque 2 · Práctica de prompts
        </button>
      </div>

      {blockTab === 'assistant' ? (
        <div className="space-y-3.5">
          {/* Selector de nivel */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-white">Nivel de explicación:</span>
            <div className="flex gap-1.5">
              {(['inicial', 'intermedio'] as LearnerLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    level === lvl
                      ? 'bg-[#2563EB] text-white'
                      : 'border border-white/15 bg-white/[0.04] text-slate-300 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* 3 preguntas preparadas */}
          <div className="space-y-1.5">
            {questions.map((q) => {
              const active = q.id === selectedQ;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedQ(q.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'border-[#22D3EE] bg-[#0F2447] text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                  }`}
                >
                  <div>
                    <span className="text-[10px] font-bold text-[#22D3EE]">{q.topic}</span>
                    <p className="mt-0.5 font-medium text-white">{q.question}</p>
                  </div>
                  {solvedChecks[q.id] && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {answer && (
            <div className="space-y-3 rounded-xl border border-white/10 bg-[#0B1B36] p-3.5 text-xs">
              <div>
                <p className="font-bold text-[#22D3EE]">Explicación ({answer.level})</p>
                <p className="mt-1 leading-relaxed text-slate-200">{answer.explanation}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#061126] p-2.5">
                <p className="font-semibold text-cyan-200">Ejemplo cotidiano</p>
                <p className="mt-1 leading-relaxed text-slate-300">{answer.everydayExample}</p>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-2.5">
                <p className="font-bold text-white">Comprobación rápida: {answer.checkQuestion}</p>
                <div className="space-y-1.5">
                  {answer.checkOptions.map((opt, idx) => {
                    const picked = checkChoice === idx;
                    const isRight = idx === answer.correctOptionIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectCheck(idx)}
                        className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          checkChoice === null
                            ? 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]'
                            : picked && isRight
                              ? 'border-emerald-400 bg-emerald-950/60 text-emerald-200'
                              : picked && !isRight
                                ? 'border-rose-400 bg-rose-950/60 text-rose-200'
                                : isRight
                                  ? 'border-emerald-400/50 bg-emerald-950/30 text-emerald-200'
                                  : 'border-white/10 bg-white/[0.02] text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {checkChoice !== null && (
                  <p className="text-[11px] font-medium text-cyan-200">{answer.checkFeedback}</p>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3.5 text-xs">
          <p className="leading-relaxed text-slate-300">
            <strong className="text-white">Escenario:</strong> {promptChallenge.scenario}
          </p>

          {/* Comparativa visual prompt genérico vs estructurado */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-rose-400/35 bg-rose-950/25 p-3">
              <p className="font-bold text-rose-200">Prompt genérico (débil)</p>
              <p className="mt-1.5 font-mono text-[11px] text-white">
                «{promptChallenge.weakPrompt}»
              </p>
              <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
                {promptChallenge.weakIssues.map((i) => (
                  <li key={i}>· {i}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/25 p-3">
              <p className="font-bold text-emerald-200">Prompt estructurado (efectivo)</p>
              <p className="mt-1.5 leading-relaxed text-slate-200">
                «{promptChallenge.strongPrompt}»
              </p>
              <div className="mt-2 space-y-0.5 text-[11px] text-cyan-200">
                <p>Rol · {promptChallenge.strongParts.rol}</p>
                <p>Contexto · {promptChallenge.strongParts.contexto}</p>
                <p>Objetivo · {promptChallenge.strongParts.objetivo}</p>
              </div>
            </div>
          </div>

          {/* Elegir el mejor prompt */}
          <div className="space-y-2">
            <p className="font-bold text-white">1. Elige la instrucción mejor estructurada:</p>
            {promptChallenge.builderOptions.map((opt) => {
              const picked = selectedPromptOpt === opt.id;
              const best = opt.hasRole && opt.hasContext && opt.hasGoal;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedPromptOpt(opt.id);
                    if (best) recordAiScore(solvedChecks, true);
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    picked
                      ? best
                        ? 'border-emerald-400 bg-emerald-950/45 text-white'
                        : 'border-amber-400 bg-amber-950/40 text-white'
                      : 'border-white/12 bg-[#0B1B36] text-slate-200 hover:bg-[#10254A]'
                  }`}
                >
                  <p className="leading-relaxed">{opt.text}</p>
                  {picked && (
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        best ? 'text-emerald-300' : 'text-amber-200'
                      }`}
                    >
                      {opt.feedback}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Evaluador de prompt propio */}
          <div className="space-y-2 rounded-xl border border-white/10 bg-[#0B1B36] p-3.5">
            <p className="font-bold text-white">
              2. Prueba a escribir tu propio prompt (Rol + Contexto + Objetivo):
            </p>
            <textarea
              rows={3}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Ej.: Actúa como profesor de informática. Soy principiante y quiero una lista de 4 pasos claros para proteger mi Wi-Fi."
              className="w-full rounded-lg border border-white/15 bg-[#050C1A] p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none"
            />
            <button
              type="button"
              disabled={customPrompt.trim().length < 10}
              onClick={() => {
                const ev = aulaAiService.evaluateCustomPrompt(customPrompt);
                setCustomResult(ev);
                if (ev.score >= 2) recordAiScore(solvedChecks, true);
              }}
              className="rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#071122] transition-colors hover:bg-[#22D3EE] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              Evaluar mi prompt
            </button>

            {customResult && (
              <div className="mt-2 rounded-lg border border-[#22D3EE]/35 bg-[#061126] p-3">
                <p className="font-bold text-white tabular-nums">
                  {customResult.summary} ({customResult.score}/{customResult.maxScore})
                </p>
                <div className="mt-1.5 flex flex-wrap gap-3 text-[11px]">
                  <span className={customResult.hasRole ? 'text-emerald-300' : 'text-slate-400'}>
                    {customResult.hasRole ? '✓ Rol' : '○ Rol'}
                  </span>
                  <span className={customResult.hasContext ? 'text-emerald-300' : 'text-slate-400'}>
                    {customResult.hasContext ? '✓ Contexto' : '○ Contexto'}
                  </span>
                  <span className={customResult.hasGoal ? 'text-emerald-300' : 'text-slate-400'}>
                    {customResult.hasGoal ? '✓ Objetivo' : '○ Objetivo'}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-300">{customResult.tip}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. ESTACIÓN HARDWARE / ORDENADOR 3D INTERACTIVO
 * ========================================================================== */
function HardwareStationPanel({
  selectedPart,
  exploded,
  onSelectPart,
  onToggleExplode,
  onRotateLeft,
  onRotateRight,
  onZoomIn,
  onZoomOut,
  onResetTransform,
  onComplete,
}: {
  selectedPart: HardwarePartId;
  exploded: boolean;
  onSelectPart: (id: HardwarePartId) => void;
  onToggleExplode: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetTransform: () => void;
  onComplete: (score: number, maxScore: number) => void;
}) {
  const [tab, setTab] = useState<'inspect' | 'quiz'>('inspect');
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, HardwarePartId>>({});

  const activePart = HARDWARE_PARTS.find((p) => p.id === selectedPart) ?? HARDWARE_PARTS[0];
  const currentQ = HARDWARE_QUIZ[quizIndex];
  const answeredPart = quizAnswers[currentQ.id];

  const handleQuizPick = (partId: HardwarePartId) => {
    if (answeredPart) return;
    onSelectPart(partId);
    const next = { ...quizAnswers, [currentQ.id]: partId };
    setQuizAnswers(next);
    const score = HARDWARE_QUIZ.reduce(
      (sum, q) => sum + (next[q.id] === q.correctPartId ? 1 : 0),
      0,
    );
    if (Object.keys(next).length === HARDWARE_QUIZ.length) {
      onComplete(score, HARDWARE_QUIZ.length);
    }
  };

  const totalQuizAnswered = Object.keys(quizAnswers).length;
  const totalQuizScore = HARDWARE_QUIZ.reduce(
    (sum, q) => sum + (quizAnswers[q.id] === q.correctPartId ? 1 : 0),
    0,
  );

  return (
    <div className="space-y-4">
      {/* Controles directos de manipulación 3D */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A1730] p-2">
        <button
          type="button"
          onClick={onToggleExplode}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            exploded
              ? 'bg-[#06B6D4] text-[#071122]'
              : 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.12]'
          }`}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          {exploded ? 'Ensamblar' : 'Despiece 3D'}
        </button>
        <button
          type="button"
          onClick={onRotateLeft}
          title="Rotar izquierda"
          className="rounded-lg border border-white/15 bg-white/[0.05] p-1.5 text-slate-200 hover:bg-white/[0.12] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onRotateRight}
          title="Rotar derecha"
          className="rounded-lg border border-white/15 bg-white/[0.05] p-1.5 text-slate-200 hover:bg-white/[0.12] cursor-pointer"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onZoomIn}
          title="Acercar"
          className="rounded-lg border border-white/15 bg-white/[0.05] p-1.5 text-slate-200 hover:bg-white/[0.12] cursor-pointer"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          title="Alejar"
          className="rounded-lg border border-white/15 bg-white/[0.05] p-1.5 text-slate-200 hover:bg-white/[0.12] cursor-pointer"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onResetTransform}
          className="ml-auto rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1.5 text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
        >
          Restablecer
        </button>
      </div>

      <div className="flex gap-1.5 rounded-xl border border-white/10 bg-[#0A1730] p-1">
        <button
          type="button"
          onClick={() => setTab('inspect')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'inspect' ? 'bg-[#06B6D4] text-[#071122]' : 'text-slate-300 hover:text-white'
          }`}
        >
          1. Inspeccionar piezas
        </button>
        <button
          type="button"
          onClick={() => setTab('quiz')}
          className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'quiz' ? 'bg-[#06B6D4] text-[#071122]' : 'text-slate-300 hover:text-white'
          }`}
        >
          2. Reto de identificación
        </button>
      </div>

      {tab === 'inspect' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {HARDWARE_PARTS.map((part) => {
              const active = part.id === selectedPart;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => onSelectPart(part.id)}
                  className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#22D3EE] bg-[#0F2447] text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.08]'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{part.name}</p>
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0B1B36] p-3.5 text-xs">
            <p className="font-display text-sm font-bold text-[#22D3EE]">{activePart.name}</p>
            <p className="leading-relaxed text-slate-200">{activePart.summary}</p>
            <div className="rounded-lg border border-white/10 bg-[#061126] p-2.5">
              <p className="font-semibold text-white">Cómo se conecta con el resto</p>
              <p className="mt-1 leading-relaxed text-slate-300">{activePart.connections}</p>
            </div>
            <p className="text-[11px] text-cyan-200">Analogía: {activePart.analogy}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
            <span>
              Pregunta {quizIndex + 1} de {HARDWARE_QUIZ.length}
            </span>
            <span>Aciertos: {totalQuizScore}</span>
          </div>

          <div className="rounded-xl border border-white/15 bg-[#0B1B36] p-3.5">
            <p className="font-display text-sm font-bold text-white">{currentQ.question}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {HARDWARE_PARTS.map((part) => {
                const isPicked = answeredPart === part.id;
                const isCorrect = part.id === currentQ.correctPartId;
                return (
                  <button
                    key={part.id}
                    type="button"
                    disabled={Boolean(answeredPart)}
                    onClick={() => handleQuizPick(part.id)}
                    className={`rounded-xl border px-3 py-2 text-left font-semibold transition-colors cursor-pointer ${
                      !answeredPart
                        ? 'border-white/15 bg-white/[0.05] text-slate-100 hover:border-[#22D3EE]'
                        : isPicked && isCorrect
                          ? 'border-emerald-400 bg-emerald-950/60 text-emerald-200'
                          : isPicked && !isCorrect
                            ? 'border-rose-400 bg-rose-950/60 text-rose-200'
                            : isCorrect
                              ? 'border-emerald-400/50 bg-emerald-950/30 text-emerald-200'
                              : 'border-white/10 bg-white/[0.02] text-slate-400'
                    }`}
                  >
                    {part.name}
                  </button>
                );
              })}
            </div>

            {answeredPart && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/10 bg-[#061126] p-2.5">
                {answeredPart === currentQ.correctPartId ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                )}
                <p className="leading-relaxed text-slate-200">{currentQ.explanation}</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            {answeredPart && quizIndex < HARDWARE_QUIZ.length - 1 ? (
              <button
                type="button"
                onClick={() => setQuizIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#06B6D4] px-4 py-2 text-xs font-bold text-[#071122] hover:bg-[#22D3EE] cursor-pointer"
              >
                Siguiente pregunta
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : totalQuizAnswered === HARDWARE_QUIZ.length ? (
              <p className="font-semibold text-emerald-300 tabular-nums">
                Reto completado: {totalQuizScore} / {HARDWARE_QUIZ.length} piezas identificadas.
              </p>
            ) : (
              <span className="text-[11px] text-slate-400">
                Selecciona una pieza para comprobar tu respuesta.
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                setQuizAnswers({});
                setQuizIndex(0);
              }}
              className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Repetir reto
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 5. ESTACIÓN PROGRESO Y CONTROL (PERSISTIDO EN localStorage)
 * ========================================================================== */
function ProgressStationPanel({
  progress,
  onResetProgress,
  onNavigateStation,
}: {
  progress: AulaProgressState;
  onResetProgress: () => void;
  onNavigateStation: (stationId: StationId) => void;
}) {
  const areas: {
    id: Exclude<StationId, 'progress'>;
    title: string;
    icon: typeof Code2;
    reviewTip: string;
  }[] = [
    {
      id: 'web',
      title: 'Desarrollo Web en 3D',
      icon: Code2,
      reviewTip: 'Repasa la jerarquía <header>, <nav>, <main> y <footer> en el mural izquierdo.',
    },
    {
      id: 'cyber',
      title: 'Ciberseguridad Visual',
      icon: ShieldCheck,
      reviewTip: 'Practica la detección de dominios sospechosos y enlaces falsos en el simulador.',
    },
    {
      id: 'ai',
      title: 'Inteligencia Artificial Educativa',
      icon: Brain,
      reviewTip: 'Completa las comprobaciones del asistente y el laboratorio de prompts (Rol + Contexto + Objetivo).',
    },
    {
      id: 'hardware',
      title: 'Hardware / Ordenador 3D',
      icon: Cpu,
      reviewTip: 'Explora el despiece 3D de CPU, RAM, SSD y placa base y resuelve el reto final.',
    },
  ];

  const completedCount = areas.filter((a) => progress[a.id]?.completed).length;
  const pct = Math.round((completedCount / areas.length) * 100);

  const areasToReview = areas.filter((a) => {
    const rec = progress[a.id];
    return !rec?.completed || rec.score < rec.maxScore;
  });

  return (
    <div className="space-y-4 text-xs">
      <div className="rounded-xl border border-[#22D3EE]/30 bg-[#0B1B36] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-sm font-bold text-white">Progreso guardado en este navegador</p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Almacenado localmente mediante localStorage (v1 sin cuenta externa).
            </p>
          </div>
          <span className="font-display text-2xl font-extrabold tabular-nums text-[#22D3EE]">
            {pct}%
          </span>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#050C1A]">
          <div
            className="h-full bg-gradient-to-r from-[#06B6D4] to-[#10B981] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-[11px] text-slate-300 tabular-nums">
          {completedCount} de {areas.length} estaciones con práctica registrada.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {areas.map((area) => {
          const Icon = area.icon;
          const rec = progress[area.id];
          return (
            <div
              key={area.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0A1730] p-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                    <p className="font-bold text-white">{area.title}</p>
                  </div>
                  {rec?.completed ? (
                    <span className="font-semibold tabular-nums text-emerald-300">
                      {rec.score}/{rec.maxScore}
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">Pendiente</span>
                  )}
                </div>
                {rec?.updatedAt && (
                  <p className="mt-1 text-[11px] text-slate-400">Última práctica: {rec.updatedAt}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigateStation(area.id)}
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#22D3EE] hover:underline cursor-pointer"
              >
                {rec?.completed ? 'Ir a repasar estación' : 'Ir a completar estación'}
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Qué conviene repasar */}
      <div className="rounded-xl border border-white/10 bg-[#0A1730] p-3.5">
        <div className="flex items-center gap-2 font-bold text-white">
          <TrendingUp className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <span>Qué conviene repasar</span>
        </div>
        {areasToReview.length === 0 ? (
          <p className="mt-1.5 text-emerald-300">
            Has completado las 4 estaciones con la máxima puntuación. Puedes volver a recorrer la
            sala o reiniciar el progreso cuando quieras practicar de nuevo.
          </p>
        ) : (
          <ul className="mt-2 space-y-1.5 text-slate-300">
            {areasToReview.map((item) => (
              <li key={item.id}>
                <strong className="text-white">{item.title}:</strong> {item.reviewTip}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-950/40 px-3.5 py-2 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-950/75 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Reiniciar progreso
        </button>
      </div>
    </div>
  );
}
