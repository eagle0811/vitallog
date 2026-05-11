'use client';

import { Activity } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-bold text-foreground">{APP_NAME}</h1>
        </div>
      </div>
    </header>
  );
}
