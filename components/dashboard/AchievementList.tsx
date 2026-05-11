'use client';

import { Achievement } from '@/lib/achievements';

interface AchievementListProps {
  achievements: Achievement[];
}

export default function AchievementList({ achievements }: AchievementListProps) {
  const earned = achievements.filter((a) => a.earned);
  const locked = achievements.filter((a) => !a.earned);

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">
        実績バッジ ({earned.length}/{achievements.length})
      </h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {earned.map((badge) => (
          <div
            key={badge.id}
            className="flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-light p-3"
          >
            <span className="text-2xl">{badge.icon}</span>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {badge.title}
              </p>
              <p className="text-xs text-muted">{badge.description}</p>
            </div>
          </div>
        ))}
        {locked.map((badge) => (
          <div
            key={badge.id}
            className="flex items-center gap-2 rounded-lg border border-border bg-card p-3 opacity-40"
          >
            <span className="text-2xl grayscale">🔒</span>
            <div>
              <p className="text-xs font-semibold text-foreground">
                {badge.title}
              </p>
              <p className="text-xs text-muted">{badge.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
