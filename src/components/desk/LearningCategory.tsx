import {
  ArrowRight,
  BarChart3,
  Bot,
  Box,
  Code2,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import type { DeskCategoryId, DeskCategoryMeta } from '../../data/workDeskContent';

interface LearningCategoryProps {
  category: DeskCategoryMeta;
  completedCount: number;
  totalCount: number;
  isActive?: boolean;
  onSelect: (categoryId: DeskCategoryId) => void;
}

function CategoryIcon({ id, className }: { id: DeskCategoryId; className?: string }) {
  switch (id) {
    case 'webdev':
      return <Code2 className={className} aria-hidden="true" />;
    case 'ai':
      return <Bot className={className} aria-hidden="true" />;
    case 'cybersecurity':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'explorer3d':
      return <Box className={className} aria-hidden="true" />;
    case 'progress':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={className} aria-hidden="true" />;
  }
}

export function LearningCategory({
  category,
  completedCount,
  totalCount,
  isActive = false,
  onSelect,
}: LearningCategoryProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
        isActive
          ? 'border-[#22D3EE] bg-[#132547] shadow-lg shadow-cyan-500/10'
          : 'border-white/12 bg-[#070F1F] hover:border-[#22D3EE]/55 hover:bg-[#0F1E3A]'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]"
          style={{ color: category.accentHex }}
        >
          <CategoryIcon id={category.id} className="h-4 w-4" />
        </div>

        {totalCount > 0 && (
          <span className="text-[11px] font-semibold tabular-nums text-slate-300">
            {completedCount}/{totalCount} hechas
          </span>
        )}
      </div>

      <div className="mt-2.5">
        <h4 className="font-display text-sm font-bold text-white">{category.title}</h4>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">{category.description}</p>
      </div>

      <div className="mt-2.5 flex items-center gap-1 text-[11px] font-semibold text-[#22D3EE]">
        <span>Abrir espacio</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
