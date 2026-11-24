import { useState } from 'react';
import { BookOpen, Calculator, HelpCircle, NotebookPen, Trash2 } from 'lucide-react';
import { HELP_GUIDE_ITEMS, QUICK_REFERENCE_RESOURCES } from '../../data/workDeskContent';

type ToolTabId = 'notes' | 'calculator' | 'resources' | 'help';

export function DeskToolsPanel() {
  const [activeTab, setActiveTab] = useState<ToolTabId>('notes');
  const [notes, setNotes] = useState(
    'Apuntes de TechLearn 360:\n- HTML crea la estructura (<header>, <nav>, <main>, <footer>).\n- CSS controla los colores y el diseño.\n- Comprobar siempre el remitente antes de abrir enlaces.',
  );

  // Simple safe calculator state (no eval)
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcStored, setCalcStored] = useState<number | null>(null);
  const [calcOp, setCalcOp] = useState<'+' | '-' | '×' | '÷' | null>(null);
  const [calcResetNext, setCalcResetNext] = useState(false);

  const handleDigit = (digit: string) => {
    if (calcResetNext || calcDisplay === '0') {
      setCalcDisplay(digit === '.' ? '0.' : digit);
      setCalcResetNext(false);
    } else {
      if (digit === '.' && calcDisplay.includes('.')) return;
      setCalcDisplay((prev) => (prev.length < 12 ? prev + digit : prev));
    }
  };

  const compute = (a: number, b: number, op: '+' | '-' | '×' | '÷'): string => {
    let result = b;
    if (op === '+') result = a + b;
    if (op === '-') result = a - b;
    if (op === '×') result = a * b;
    if (op === '÷') {
      if (b === 0) return 'Error';
      result = a / b;
    }
    return Number(result.toFixed(6)).toString();
  };

  const handleOperator = (nextOp: '+' | '-' | '×' | '÷') => {
    const current = parseFloat(calcDisplay);
    if (Number.isNaN(current)) return;
    if (calcStored !== null && calcOp && !calcResetNext) {
      const res = compute(calcStored, current, calcOp);
      setCalcDisplay(res);
      setCalcStored(res === 'Error' ? null : parseFloat(res));
    } else {
      setCalcStored(current);
    }
    setCalcOp(nextOp);
    setCalcResetNext(true);
  };

  const handleEquals = () => {
    if (calcStored === null || !calcOp) return;
    const current = parseFloat(calcDisplay);
    if (Number.isNaN(current)) return;
    const res = compute(calcStored, current, calcOp);
    setCalcDisplay(res);
    setCalcStored(null);
    setCalcOp(null);
    setCalcResetNext(true);
  };

  const handleClearCalc = () => {
    setCalcDisplay('0');
    setCalcStored(null);
    setCalcOp(null);
    setCalcResetNext(false);
  };

  const tabs: { id: ToolTabId; label: string; icon: typeof NotebookPen }[] = [
    { id: 'notes', label: 'Bloc de notas', icon: NotebookPen },
    { id: 'calculator', label: 'Calculadora', icon: Calculator },
    { id: 'resources', label: 'Recursos de consulta', icon: BookOpen },
    { id: 'help', label: 'Ayuda e instrucciones', icon: HelpCircle },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#22D3EE] bg-[#132547] text-white'
                  : 'border-white/10 bg-[#070F1F] text-slate-300 hover:bg-white/[0.08]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Bloc de notas */}
      {activeTab === 'notes' && (
        <div className="rounded-xl border border-white/10 bg-[#070F1F] p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-white">
              Bloc de notas rápido (se conserva durante esta sesión)
            </p>
            <button
              type="button"
              onClick={() => setNotes('')}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/[0.1] cursor-pointer"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              Limpiar
            </button>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={5}
            aria-label="Bloc de notas de estudio"
            placeholder="Escribe aquí tus apuntes, ideas o recordatorios..."
            className="mt-2 w-full rounded-lg border border-white/15 bg-[#040914] p-2.5 text-xs leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      )}

      {/* 2. Calculadora */}
      {activeTab === 'calculator' && (
        <div className="mx-auto max-w-xs rounded-xl border border-white/10 bg-[#070F1F] p-3">
          <div className="rounded-lg border border-white/10 bg-[#040914] px-3 py-2 text-right font-mono">
            <div className="h-4 text-[10px] text-slate-400">
              {calcStored !== null && calcOp ? `${calcStored} ${calcOp}` : ''}
            </div>
            <div className="text-xl font-bold tabular-nums text-[#22D3EE]">{calcDisplay}</div>
          </div>

          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
            {['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+'].map(
              (btn) => {
                const isOp = btn === '÷' || btn === '×' || btn === '-' || btn === '+';
                const isEq = btn === '=';
                return (
                  <button
                    key={btn}
                    type="button"
                    onClick={() => {
                      if (isOp) handleOperator(btn);
                      else if (isEq) handleEquals();
                      else handleDigit(btn);
                    }}
                    className={`rounded-lg py-2 text-sm font-bold transition-colors cursor-pointer ${
                      isEq
                        ? 'bg-[#06B6D4] text-[#070F1F] hover:bg-[#22D3EE]'
                        : isOp
                          ? 'bg-[#1D173A] text-[#C4B5FD] hover:bg-[#2B2156]'
                          : 'bg-white/[0.06] text-white hover:bg-white/[0.14]'
                    }`}
                  >
                    {btn}
                  </button>
                );
              },
            )}
          </div>
          <button
            type="button"
            onClick={handleClearCalc}
            className="mt-2 w-full rounded-lg border border-white/10 bg-white/[0.04] py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/[0.1] cursor-pointer"
          >
            Borrar (C)
          </button>
        </div>
      )}

      {/* 3. Recursos de consulta */}
      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_REFERENCE_RESOURCES.map((res) => (
            <div
              key={res.term}
              className="rounded-xl border border-white/10 bg-[#070F1F] p-3 text-xs"
            >
              <p className="text-[10px] font-semibold text-[#22D3EE]">{res.area}</p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">{res.term}</p>
              <p className="mt-1 leading-relaxed text-slate-300">{res.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* 4. Ayuda e instrucciones */}
      {activeTab === 'help' && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {HELP_GUIDE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-[#070F1F] p-3 text-xs"
            >
              <p className="font-display text-sm font-bold text-white">{item.title}</p>
              <p className="mt-1 leading-relaxed text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
