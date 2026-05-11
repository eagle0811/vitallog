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
  Settings,
} from 'lucide-react';

const iconMap = {
  Home,
  Scale,
  UtensilsCrossed,
  Dumbbell,
  Moon,
  Droplets,
  LayoutDashboard,
  Settings,
};

const navItems = [
  { href: '/', label: 'ホーム', icon: 'Home' },
  { href: '/weight', label: '体重', icon: 'Scale' },
  { href: '/meals', label: '食事', icon: 'UtensilsCrossed' },
  { href: '/exercise', label: '運動', icon: 'Dumbbell' },
  { href: '/sleep', label: '睡眠', icon: 'Moon' },
  { href: '/water', label: '水分', icon: 'Droplets' },
  { href: '/dashboard', label: 'ダッシュボード', icon: 'LayoutDashboard' },
  { href: '/settings', label: '設定', icon: 'Settings' },
] as const;

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 border-r border-border bg-card md:block">
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-light text-primary'
                  : 'text-muted hover:bg-primary-light/50 hover:text-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
