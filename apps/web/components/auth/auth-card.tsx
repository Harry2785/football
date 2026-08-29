'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

type AuthMode = 'login' | 'signup';

type AuthProps = {
  mode: AuthMode;
};

export default function AuthCard({ mode }: AuthProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const buttonText = useMemo(() => {
    return mode === 'login' ? 'Sign in' : 'Create account';
  }, [mode]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = mode === 'signup'
        ? { email, password, name }
        : { email, password };

      const response = await fetch(`${apiBase}/api/v1/auth/${mode === 'signup' ? 'signup' : 'login'}`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail ?? 'Authentication failed');
      }

      const csrfToken = document.cookie
        .split('; ')
        .find((cookie) => cookie.startsWith('csrf_token='))
        ?.split('=')[1];

      if (csrfToken) {
        document.cookie = `x-csrf-token=${csrfToken}; path=/; max-age=604800`;
      }
      router.push('/profile');
      router.refresh();
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-soft backdrop-blur-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Football Fusion</p>
          <h1 className="mt-2 text-3xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 font-black text-slate-950">F</div>
      </div>

      <div className="mb-5 flex gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-1">
        <Link href="/login" className={`flex-1 rounded-xl px-3 py-2 text-center text-sm font-medium ${mode === 'login' ? 'bg-emerald-500/15 text-emerald-200' : 'text-slate-400'}`}>
          Login
        </Link>
        <Link href="/signup" className={`flex-1 rounded-xl px-3 py-2 text-center text-sm font-medium ${mode === 'signup' ? 'bg-emerald-500/15 text-emerald-200' : 'text-slate-400'}`}>
          Sign up
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' && (
          <label className="block text-sm text-slate-300">
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/50" placeholder="Your full name" required />
          </label>
        )}

        <label className="block text-sm text-slate-300">
          Email address
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/50" placeholder="name@email.com" required />
        </label>

        <label className="block text-sm text-slate-300">
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-emerald-400/50" placeholder="••••••••" required />
        </label>

        {error && <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}

        <button type="submit" disabled={loading} className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-sky-500 px-4 py-3 font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60">
          {loading ? 'Please wait...' : buttonText}
        </button>
      </form>

      <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-slate-500">
        <div className="h-px flex-1 bg-white/10" />
        Or continue with
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="space-y-2">
        {['Google', 'Apple', 'Magic link'].map((provider) => (
          <button key={provider} type="button" className="w-full rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2.5 text-sm font-medium text-slate-200 transition hover:border-emerald-400/30 hover:bg-slate-800/80">
            {provider}
          </button>
        ))}
      </div>
    </div>
  );
}
