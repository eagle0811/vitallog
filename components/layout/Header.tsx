'use client';

import { Activity, Sun, Moon, Monitor } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';
import { useTheme, Theme } from '@/lib/theme';

const themeIcons: Record<Theme, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const themeOrder: Theme[] = ['light', 'dark', 'system'];

export default function Header() {
  const { theme, setTheme, mounted } = useTheme();

  const cycleTheme = () => {
    const currentIndex = themeOrder.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themeOrder.length;
    setTheme(themeOrder[nextIndex]);
  };

  const ThemeIcon = themeIcons[theme];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-bold text-foreground">{APP_NAME}</h1>
        </div>
        {mounted && (
          <button
            onClick={cycleTheme}
            className="rounded-lg p-2 text-muted transition-colors hover:bg-border hover:text-foreground"
            title={`テーマ: ${theme}`}
          >
            <ThemeIcon className="h-5 w-5" />
          </button>
        )}
      </div>
    </header>
  );
}
