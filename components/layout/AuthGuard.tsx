'use client';

import { useAuth } from '@/lib/auth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const publicPaths = ['/login', '/signup'];

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading, isConfigured } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isConfigured || loading) return;

    const isPublicPath = publicPaths.includes(pathname);

    if (!user && !isPublicPath) {
      router.push('/login');
    }

    if (user && isPublicPath) {
      router.push('/');
    }
  }, [user, loading, isConfigured, pathname, router]);

  // If Supabase is not configured, allow all access (localStorage mode)
  if (!isConfigured) {
    return <>{children}</>;
  }

  if (loading) {
    return <LoadingSpinner message="認証を確認中..." />;
  }

  const isPublicPath = publicPaths.includes(pathname);

  if (!user && !isPublicPath) {
    return <LoadingSpinner message="ログインページへ移動中..." />;
  }

  return <>{children}</>;
}
