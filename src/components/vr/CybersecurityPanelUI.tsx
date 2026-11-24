import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Link2,
  Mail,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { PHISHING_EMAIL_CASES } from '../../data/vrDemoContent';

type VerdictChoice = 'legitimate' | 'suspicious';

export function CybersecurityPanelUI() {
  const [caseIndex, setCaseIndex] = useState(0);
  const [verdicts, setVerdicts] = useState<Record<string, VerdictChoice>>({});
  const [linkNotice, setLinkNotice] = useState(false);
  const [showFinalSummary, setShowFinalSummary] = useState(false);

  const activeCase = PHISHING_EMAIL_CASES[caseIndex];
  const userVerdict = verdicts[activeCase.id];
  const hasAnswered = userVerdict !== undefined;

  const isUserCorrect =
    hasAnswered &&
    ((activeCase.isSuspicious && userVerdict === 'suspicious') ||
      (!activeCase.isSuspicious && userVerdict === 'legitimate'));

  const answeredCount = Object.keys(verdicts).length;
  const totalCorrect = PHISHING_EMAIL_CASES.filter((c) => {
    const v = verdicts[c.id];
    if (!v) return false;
    return c.isSuspicious ? v === 'suspicious' : v === 'legitimate';
  }).length;

  const handleDecide = (choice: VerdictChoice) => {
    if (hasAnswered) return;
    setVerdicts((prev) => ({
      ...prev,
      [activeCase.id]: choice,
    }));
  };

  const handleNextExample = () => {
    setLinkNotice(false);
    const nextUnanswered = PHISHING_EMAIL_CASES.findIndex(
      (c, i) => i !== caseIndex && !verdicts[c.id],
    );
    if (nextUnanswered !== -1) {
      setCaseIndex(nextUnanswered);
    } else if (answeredCount === PHISHING_EMAIL_CASES.length) {
      setShowFinalSummary(true);
    } else {
      setCaseIndex((prev) => (prev + 1) % PHISHING_EMAIL_CASES.length);
    }
  };

  const handleRestart = () => {
    setCaseIndex(0);
    setVerdicts({});
    setLinkNotice(false);
    setShowFinalSummary(false);
  };

  return (
    <div className="space-y-3">
      {/* Cabecera pedagógica común */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-display text-sm font-bold text-white">
            Identifica el phishing · Análisis de correos ficticios
          </p>
          <p className="text-xs text-slate-300">
            Datos 100% ficticios (.example) y enlaces inactivos · Lee el correo y decide si es
            legítimo o sospechoso.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
          <span className="tabular-nums text-[#22D3EE]">
            Ejemplo {caseIndex + 1} de {PHISHING_EMAIL_CASES.length}
          </span>
          <span className="text-white/25" aria-hidden="true">·</span>
          <span className="tabular-nums text-emerald-300">
            Aciertos: {totalCorrect} / {PHISHING_EMAIL_CASES.length}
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

      {showFinalSummary ? (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#070F1F] p-3.5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-2 lg:col-span-4">
            <div>
              <p className="text-[11px] font-semibold text-[#22D3EE]">Simulación completada</p>
              <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-white">
                {totalCorrect} / {PHISHING_EMAIL_CASES.length} correos acertados
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Ya has practicado cómo revisar remitentes, detectar urgencia artificial y
                desconfiar de enlaces sospechosos.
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

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:col-span-8">
            {PHISHING_EMAIL_CASES.map((item) => {
              const v = verdicts[item.id];
              const ok = item.isSuspicious ? v === 'suspicious' : v === 'legitimate';
              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-semibold text-white">
                    {ok ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                    )}
                    <span>{item.isSuspicious ? 'Sospechoso (Phishing)' : 'Legítimo'}</span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium text-slate-200">{item.subject}</p>
                  <p className="mt-1 font-mono text-[10px] text-slate-400">{item.senderEmail}</p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Correo electrónico simulado */}
          <div className="rounded-xl border border-white/15 bg-[#070F1F] p-3 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#22D3EE]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {activeCase.label}
              </span>
              <span className="text-[10px] text-slate-400">Correo simulado</span>
            </div>

            <div className="mt-2 space-y-1 text-xs">
              <p className="text-slate-300">
                <strong className="text-white">Remitente: </strong>
                {activeCase.senderName}{' '}
                <span
                  className={`font-mono text-[11px] ${
                    hasAnswered
                      ? activeCase.isSuspicious
                        ? 'rounded bg-amber-500/20 px-1 py-0.5 text-amber-200 underline decoration-amber-400'
                        : 'rounded bg-emerald-500/20 px-1 py-0.5 text-emerald-200'
                      : 'text-cyan-300'
                  }`}
                >
                  &lt;{activeCase.senderEmail}&gt;
                </span>
              </p>
              <p className="text-slate-300">
                <strong className="text-white">Asunto: </strong>
                <span
                  className={
                    hasAnswered && activeCase.isSuspicious
                      ? 'rounded bg-amber-500/20 px-1 py-0.5 text-amber-100'
                      : 'text-white'
                  }
                >
                  {activeCase.subject}
                </span>
              </p>
            </div>

            <p className="mt-2.5 rounded-lg border border-white/10 bg-[#0B162C] p-2.5 text-xs leading-relaxed text-slate-200">
              {activeCase.bodyParts.map((part, idx) => {
                if (hasAnswered && part.cueType === 'alert') {
                  return (
                    <mark
                      key={idx}
                      className="rounded bg-amber-500/25 px-1 text-amber-100 underline decoration-amber-400"
                    >
                      {part.text}
                    </mark>
                  );
                }
                if (hasAnswered && part.cueType === 'safe') {
                  return (
                    <mark
                      key={idx}
                      className="rounded bg-emerald-500/20 px-1 text-emerald-100"
                    >
                      {part.text}
                    </mark>
                  );
                }
                return <span key={idx}>{part.text}</span>;
              })}
            </p>

            {/* Enlace simulado inerte */}
            {activeCase.simulatedLinkText && activeCase.simulatedLinkDestination && (
              <div className="mt-2.5 rounded-lg border border-white/10 bg-[#040914] p-2">
                <button
                  type="button"
                  onClick={() => setLinkNotice(true)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    hasAnswered
                      ? 'border border-amber-400/60 bg-amber-500/20 text-amber-100'
                      : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                  }`}
                >
                  <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeCase.simulatedLinkText}
                </button>
                <p className="mt-1 font-mono text-[10px] text-slate-400">
                  Destino simulado: {activeCase.simulatedLinkDestination}
                </p>
                {linkNotice && (
                  <p className="mt-1 text-[11px] font-medium text-amber-200">
                    Enlace simulado inactivo: en esta práctica nunca se abre ninguna web externa.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Decisión o corrección detallada */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#070F1F] p-3 lg:col-span-6">
            {!hasAnswered ? (
              <div className="flex h-full flex-col justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#22D3EE]">
                    Paso 1 · Evalúa el mensaje
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    ¿Consideras que este correo es legítimo o sospechoso?
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Fíjate en la dirección del remitente, el tono de urgencia y si pide contraseñas
                    o pagos mediante enlaces externos.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleDecide('legitimate')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-bold text-emerald-100 transition-colors hover:bg-emerald-500/25 cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    Es legítimo
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecide('suspicious')}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/55 bg-amber-500/20 px-3.5 py-2.5 text-xs font-bold text-amber-100 transition-colors hover:bg-amber-500/30 cursor-pointer"
                  >
                    <ShieldAlert className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    Es sospechoso (Phishing)
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {/* Resultado inmediato */}
                <div
                  className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${
                    isUserCorrect
                      ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
                      : 'border-amber-400/50 bg-amber-500/15 text-amber-100'
                  }`}
                >
                  {isUserCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  )}
                  <p className="leading-relaxed">
                    <strong>
                      {isUserCorrect ? '¡Acierto! ' : 'Revisa este caso: '}
                    </strong>
                    {activeCase.isSuspicious
                      ? 'Este correo simulado es sospechoso (phishing). Hemos resaltado las señales de alerta a la izquierda.'
                      : 'Este correo simulado es legítimo. Hemos marcado los indicios positivos a la izquierda.'}
                  </p>
                </div>

                {/* Explicación de señales */}
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#22D3EE]">
                    Señales explicadas
                  </p>
                  {activeCase.signals.map((sig) => (
                    <div
                      key={sig.id}
                      className="rounded-lg border border-white/10 bg-[#0B162C] px-2.5 py-1.5 text-[11px] leading-relaxed text-slate-200"
                    >
                      <strong
                        className={sig.type === 'alert' ? 'text-amber-300' : 'text-emerald-300'}
                      >
                        {sig.title}:{' '}
                      </strong>
                      {sig.detail}
                    </div>
                  ))}
                </div>

                {/* Recomendaciones prácticas */}
                <div className="rounded-lg border border-white/10 bg-[#0B162C] p-2.5">
                  <p className="text-[11px] font-semibold text-white">
                    Recomendaciones prácticas
                  </p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-300">
                    {activeCase.recommendations.map((rec) => (
                      <li key={rec}>{rec}</li>
                    ))}
                  </ul>
                </div>

                {/* Botones de continuidad */}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleNextExample}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 py-2 text-xs font-bold text-[#070F1F] transition-colors hover:bg-[#22D3EE] cursor-pointer"
                  >
                    {answeredCount === PHISHING_EMAIL_CASES.length
                      ? 'Ver resultado final'
                      : 'Probar otro ejemplo'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
