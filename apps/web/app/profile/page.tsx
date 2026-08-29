'use client';

import { useEffect, useState } from 'react';

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

type FavoriteState = {
  clubs: string[];
  national_teams: string[];
  leagues: string[];
  players: string[];
};

type UserProfile = {
  id: string;
  email: string;
  name: string;
  provider: string;
  favorites: FavoriteState;
};

const favoriteOptions = {
  clubs: ['Arsenal', 'Manchester City', 'Real Madrid', 'Liverpool', 'Inter Milan'],
  national_teams: ['England', 'Brazil', 'France', 'Argentina', 'Netherlands'],
  leagues: ['Premier League', 'LaLiga', 'Serie A', 'Bundesliga', 'Ligue 1'],
  players: ['Bukayo Saka', 'Kylian Mbappé', 'Jude Bellingham', 'Erling Haaland', 'Vinícius Júnior'],
};

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [favorites, setFavorites] = useState<FavoriteState>({
    clubs: [],
    national_teams: [],
    leagues: [],
    players: [],
  });
  const [loading, setLoading] = useState(true);

  const csrfToken = () => document.cookie.split('; ').find((cookie) => cookie.startsWith('csrf_token='))?.split('=')[1] ?? '';

  const loadProfile = async () => {
    try {
      const response = await fetch(`${apiBase}/api/v1/auth/me`, { credentials: 'include' });
      if (!response.ok) {
        throw new Error('Not authenticated');
      }
      const data = await response.json();
      setUser(data);
      setFavorites(data.favorites ?? { clubs: [], national_teams: [], leagues: [], players: [] });
    } catch {
      window.location.href = '/login';
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const toggleFavorite = async (category: keyof typeof favoriteOptions, value: string) => {
    const next = { ...favorites };
    const list = next[category] ?? [];
    next[category] = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
    setFavorites(next);

    try {
      const response = await fetch(`${apiBase}/api/v1/auth/favorites`, {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': csrfToken(),
        },
        body: JSON.stringify(next),
      });
      if (!response.ok) {
        throw new Error('Could not update favorites');
      }
      const data = await response.json();
      setUser((prev) => prev ? { ...prev, favorites: data.favorites } : data);
    } catch {
      setFavorites(favorites);
    }
  };

  if (loading) {
    return <main className="flex min-h-screen items-center justify-center text-slate-200">Loading profile…</main>;
  }

  return (
    <main className="min-h-screen px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Personalization</p>
          <h1 className="mt-2 text-3xl font-bold">{user?.name ?? 'Your profile'}</h1>
          <p className="mt-2 text-slate-300">{user?.email}</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {(Object.keys(favoriteOptions) as (keyof typeof favoriteOptions)[]).map((category) => (
            <section key={category} className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
              <h2 className="mb-4 text-xl font-bold capitalize">{category.replace('_', ' ')}</h2>
              <div className="flex flex-wrap gap-2">
                {favoriteOptions[category].map((option) => {
                  const active = favorites[category]?.includes(option) ?? false;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleFavorite(category, option)}
                      className={`rounded-full border px-3 py-1.5 text-sm transition ${active ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200' : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-sky-400/30 hover:text-sky-200'}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
