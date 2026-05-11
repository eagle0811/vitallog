'use client';

interface CalorieProgressProps {
  current: number;
  goal: number;
}

export default function CalorieProgress({ current, goal }: CalorieProgressProps) {
  const percentage = Math.min((current / goal) * 100, 100);
  const isOver = current > goal;

  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">
          今日の摂取カロリー
        </span>
        <span
          className={`text-sm font-bold ${isOver ? 'text-danger' : 'text-primary'}`}
        >
          {current} / {goal} kcal
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-border">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOver ? 'bg-danger' : 'bg-primary'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-muted">
        {isOver
          ? `${current - goal} kcal オーバー`
          : `残り ${goal - current} kcal`}
      </p>
    </div>
  );
}
