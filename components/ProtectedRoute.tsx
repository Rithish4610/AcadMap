'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '../store/useAppStore';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = useAppStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace('/auth');
    }
  }, [router, user]);

  if (!user) {
    return <div className="min-h-screen bg-slate-50 dark:bg-slate-950" />;
  }

  return <>{children}</>;
}
