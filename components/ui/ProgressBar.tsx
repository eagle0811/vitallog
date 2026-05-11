interface ProgressBarProps {
  current: number;
  goal: number;
  label?: string;
  color?: string;
  showText?: boolean;
  unit?: string;
}

export default function ProgressBar({
  current,
  goal,
  label,
  color = 'bg-primary',
  showText = true,
  unit = '',
}: ProgressBarProps) {
  const percentage = Math.min((current / goal) * 100, 100);
  const isOver = current > goal;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      {(label || showText) && (
        <div className="mb-2 flex items-center justify-between text-sm">
          {label && <span className="text-muted">{label}</span>}
          {showText && (
            <span
              className={`font-bold ${isOver ? 'text-danger' : 'text-foreground'}`}
            >
              {current} / {goal}
              {unit && ` ${unit}`}
            </span>
          )}
        </div>
      )}
      <div className="h-3 overflow-hidden rounded-full bg-border">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOver ? 'bg-danger' : color
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
