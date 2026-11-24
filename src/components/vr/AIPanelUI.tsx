import { useState } from 'react';
import { Bot, Check, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { AI_ASSISTANT_QUERIES } from '../../data/vrDemoContent';

export function AIPanelUI() {
  const [selectedQueryId, setSelectedQueryId] = useState(AI_ASSISTANT_QUERIES[0].id);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const activeQuery =
    AI_ASSISTANT_QUERIES.find((q) => q.id === selectedQueryId) ?? AI_ASSISTANT_QUERIES[0];

  const completedCount = Object.keys(selectedAnswers).length;
  const correctCount = AI_ASSISTANT_QUERIES.filter(
    (q) => selectedAnswers[q.id] === q.activity.correctIndex,
  ).length;
  const allCompleted = completedCount === AI_ASSISTANT_QUERIES.length;

  const activeChoice = selectedAnswers[activeQuery.id];
  const activeAnswered = activeChoice !== undefined;

  const handleChooseOption = (optionIndex: number) => {
    if (activeAnswered) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [activeQuery.id]: optionIndex,
    }));
  };

  const handleRestart = () => {
    setSelectedQueryId(AI_ASSISTANT_QUERIES[0].id);
    setSelectedAnswers({});
    setShowSummary(false);
  };

  return (
    <div className="space-y-3">
      {/* Cabecera pedagógica + modo local explícito */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-sm font-bold text-white">
            Aprende con un asistente virtual · 3 consultas guiadas
          </p>
          <p className="text-xs text-slate-300">
            Modo local educativo (respuestas preparadas sin API externa) · Selecciona una pregunta,
            lee el ejemplo y completa la comprobación.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className="tabular-nums text-[#C4B5FD]">
            Completadas: {completedCount} / {AI_ASSISTANT_QUERIES.length}
          </span>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span className="tabular-nums text-emerald-300">
            Aciertos: {correctCount} / {AI_ASSISTANT_QUERIES.length}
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

      {/* Selector de las 3 consultas preparadas */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {AI_ASSISTANT_QUERIES.map((q, idx) => {
          const isSelected = !showSummary && q.id === selectedQueryId;
          const isDone = selectedAnswers[q.id] !== undefined;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setSelectedQueryId(q.id);
                setShowSummary(false);
              }}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#8B5CF6] bg-[#1D173A] text-white'
                  : 'border-white/10 bg-[#070F1F] text-slate-200 hover:bg-white/[0.08]'
              }`}
            >
              <span className="leading-snug">
                {idx + 1}. {q.question}
              </span>
              {isDone && (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Vista de resumen final */}
      {showSummary ? (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#8B5CF6]/40 bg-[#070F1F] p-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-2 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold text-[#C4B5FD]">Recorrido completado</p>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {correctCount} / {AI_ASSISTANT_QUERIES.length} aciertos
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Has consultado las tres preguntas clave del asistente local y verificado cada
                concepto con su ejemplo práctico.
              </p>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Volver a empezar
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-8">
            {AI_ASSISTANT_QUERIES.map((q) => {
              const ok = selectedAnswers[q.id] === q.activity.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs"
                >
                  <div className="flex items-start gap-1.5 font-semibold text-white">
                    {ok ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    )}
                    <span>{q.question}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                    {q.activity.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Vista de explicación + ejemplo + comprobación */
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Respuesta y ejemplo del asistente */}
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C4B5FD]">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              Respuesta del asistente educativo
            </div>
            <p className="text-xs leading-relaxed text-slate-100">{activeQuery.answer}</p>

            <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#151230] p-2.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ejemplo práctico
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">{activeQuery.example}</p>
            </div>
          </div>

          {/* Comprobación rápida */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
            <div>
              <p className="text-[11px] font-semibold text-[#22D3EE]">
                Actividad de comprobación
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                {activeQuery.activity.prompt}
              </p>

              <div className="mt-2 space-y-1.5">
                {activeQuery.activity.options.map((opt, idx) => {
                  const isChosen = activeChoice === idx;
                  const isCorrect = idx === activeQuery.activity.correctIndex;
                  let style =
                    'border-white/12 bg-white/[0.04] text-slate-200 hover:bg-white/[0.1]';
                  if (activeAnswered) {
                    if (isCorrect) {
                      style = 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100';
                    } else if (isChosen) {
                      style = 'border-amber-400/70 bg-amber-500/20 text-amber-100';
                    } else {
                      style = 'border-white/10 bg-white/[0.02] text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={activeAnswered}
                      onClick={() => handleChooseOption(idx)}
                      className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs leading-snug transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeAnswered && (
              <div className="mt-2.5 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 sm:flex-row sm:items-center">
                <p className="text-[11px] leading-relaxed text-slate-200">
                  {activeQuery.activity.explanation}
                </p>

                {allCompleted && (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="shrink-0 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer"
                  >
                    Ver resultado final
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
