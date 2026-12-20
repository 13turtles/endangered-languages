import { EGIDS_CONFIG, type EgidsLevel } from '@/data/types';

interface EgidsBadgeProps {
  level: EgidsLevel;
  size?: 'sm' | 'md';
  showTooltip?: boolean;
}

export function EgidsBadge({ level, size = 'md' }: EgidsBadgeProps) {
  const cfg = EGIDS_CONFIG[level];
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${padding}`}
      style={{ backgroundColor: `${cfg.hex}1A`, color: cfg.hex, border: `1px solid ${cfg.hex}55` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cfg.hex }} />
      Level {level}: {cfg.label}
    </span>
  );
}

export function EgidsDot({ level, className = '' }: { level: EgidsLevel; className?: string }) {
  const cfg = EGIDS_CONFIG[level];
  return <span className={`inline-block rounded-full ${className}`} style={{ backgroundColor: cfg.hex }} />;
}
