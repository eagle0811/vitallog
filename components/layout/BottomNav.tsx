'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Scale,
  UtensilsCrossed,
  Dumbbell,
  Moon,
  Droplets,
  LayoutDashboard,
} from 'lucide-react';

const iconMap = {
  Home,
  Scale,
  UtensilsCrossed,
  Dumbbell,
  Moon,
  Droplets,
  LayoutDashboard,
};

const navItems = [
  { href: '/', label: 'ホーム', icon: 'Home' },
  { href: '/weight', label: '体重', icon: 'Scale' },
  { href: '/meals', label: '食事', icon: 'UtensilsCrossed' },
  { href: '/exercise', label: '運動', icon: 'Dumbbell' },
  { href: '/sleep', label: '睡眠', icon: 'Moon' },
  { href: '/water', label: '水分', icon: 'Droplets' },
  { href: '/dashboard', label: '総合', icon: 'LayoutDashboard' },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-xs transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
