'use client';

interface HealthScoreProps {
  score: number;
  label: string;
}

export default function HealthScore({ score, label }: HealthScoreProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 80) return 'var(--primary)';
    if (score >= 60) return 'var(--secondary)';
    if (score >= 40) return 'var(--accent)';
    return 'var(--danger)';
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg width="180" height="180" className="-rotate-90">
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="10"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{score}</span>
          <span className="text-xs text-muted">/ 100</span>
        </div>
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
    </div>
  );
}
