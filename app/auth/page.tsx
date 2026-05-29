'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '../../components/nav/Navbar';
import Input from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { useAppStore } from '../../store/useAppStore';
import { ShieldCheck, UserPlus } from 'lucide-react';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { login } = useAppStore();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(email);
    router.push('/saved');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-panel background-panel p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-600">{mode === 'login' ? 'Welcome back' : 'Create your account'}</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{mode === 'login' ? 'Sign in to continue' : 'Join CampusIQ'}</h1>
            </div>
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-sm font-semibold text-brand-600 transition hover:text-brand-500"
            >
              {mode === 'login' ? 'Create account' : 'Sign in instead'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid gap-4">
              <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                Email address
                <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@example.com" required />
              </label>
              <label className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                Password
                <Input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="••••••••" required />
              </label>
            </div>
            <Button type="submit">{mode === 'login' ? 'Sign in' : 'Sign up'}</Button>
          </form>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-[28px] border border-panel background-panel p-5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
              <div className="flex items-center gap-3 text-brand-500">
                <ShieldCheck className="h-5 w-5" />
                <span className="font-semibold">Secure sign-in</span>
              </div>
              <p className="mt-3 text-slate-500 dark:text-slate-400">Your saved colleges stay private and locally persisted for quick access.</p>
            </div>
            <div className="rounded-[28px] border border-panel background-panel p-5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
              <div className="flex items-center gap-3 text-brand-500">
                <UserPlus className="h-5 w-5" />
                <span className="font-semibold">Fast onboarding</span>
              </div>
              <p className="mt-3 text-slate-500 dark:text-slate-400">Sign in quickly and start saving colleges with one click.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
