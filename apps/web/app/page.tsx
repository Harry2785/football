'use client';

import { useQuery } from '@tanstack/react-query';
import { Activity, ArrowRight, Bell, CalendarClock, ChevronDown, CircleDashed, Search, ShieldCheck, TrendingUp, Trophy, Zap } from 'lucide-react';
import SearchModal from '@/components/search/search-modal';
import MatchTabs from '@/components/matches/match-tabs';
import MatchCard from '@/components/matches/match-card';
import FeedCard from '@/components/feed/feed-card';
import TransferTicker from '@/components/transfers/transfer-ticker';

type FeedItem = {
  tag: string;
  title: string;
  summary: string;
  time: string;
  tone: 'emerald' | 'sky' | 'amber';
};

const defaultFeed: FeedItem[] = [
  {
    tag: 'Breaking',
    title: 'Arsenal accelerate recruitment as midfield rebuild takes shape',
    summary: 'Multiple sources indicate a new holding midfielder is at the top of the shortlist after a dramatic run of injuries.',
    time: '3m ago',
    tone: 'emerald'
  },
  {
    tag: 'Analysis',
    title: 'How PSG are turning their high press into top-end transition threat',
    summary: 'The Parisians have produced 19 high-intensity turnovers in their last three matches.',
    time: '18m ago',
    tone: 'sky'
  },
  {
    tag: 'Rumour',
    title: 'Juventus weighing up summer move for winger as vacancy grows',
    summary: 'A bid could land before the domestic window closes, depending on player appetite.',
    time: '42m ago',
    tone: 'amber'
  }
];

const matches = [
  { league: 'Premier League', status: 'Live', minute: '72', home: 'Arsenal', away: 'Man City', homeScore: 2, awayScore: 1, event: 'GOL', accent: 'emerald', live: true },
  { league: 'LaLiga', status: 'FT', minute: '90', home: 'Real Madrid', away: 'Barcelona', homeScore: 2, awayScore: 2, event: 'DRAW', accent: 'amber', live: false },
  { league: 'Serie A', status: 'Upcoming', minute: '19:30', home: 'Inter', away: 'Napoli', homeScore: 0, awayScore: 0, event: 'KICKOFF', accent: 'sky', live: false }
];

const transferItems = [
  { type: 'Confirmed', player: 'Pedro Neto', club: 'Arsenal', fee: '€60m', direction: 'to', league: 'Premier League' },
  { type: 'Loan', player: 'Rasmus Hojlund', club: 'Juventus', fee: 'Season loan', direction: 'to', league: 'Serie A' },
  { type: 'Rumour', player: 'Milos Kerkez', club: 'Bournemouth', fee: '€35m', direction: 'to', league: 'Premier League' }
];

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export default function HomePage() {
  const { data: feedItems = defaultFeed, isLoading } = useQuery({
    queryKey: ['feed'],
    queryFn: async () => {
      const response = await fetch(`${apiBase}/api/v1/feed/`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error('Feed unavailable');
      }
      const payload = await response.json();
      return (payload.items ?? defaultFeed) as FeedItem[];
    },
    staleTime: 30_000,
    retry: 1
  });

  return (
    <main className="min-h-screen px-4 pb-10 pt-6 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/25 p-4 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-lg font-black text-slate-950">F</div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Football intelligence</p>
              <h1 className="text-xl font-bold">Football Fusion</h1>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center lg:max-w-xl">
            <div className="flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2 shadow-soft">
              <Search className="h-4 w-4 text-slate-400" />
              <SearchModal />
            </div>
          </div>

          <div className="flex items-center gap-2 self-end lg:self-auto">
            <button className="rounded-xl border border-white/10 bg-slate-900/70 p-2.5 text-slate-300">
              <Bell className="h-4 w-4" />
            </button>
            <a href="/login" className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2 text-sm font-medium text-slate-200">Login</a>
            <a href="/profile" className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-300">Profile</a>
          </div>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Live matches', value: '18', icon: Activity },
            { label: 'Transfer buzz', value: '41', icon: TrendingUp },
            { label: 'Top leagues', value: '12', icon: Trophy },
            { label: 'Integrity', value: '99.2%', icon: ShieldCheck }
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="panel p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</span>
                <Icon className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="text-3xl font-black">{value}</div>
            </div>
          ))}
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
          <div className="space-y-6">
            <section className="panel p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Match center</p>
                  <h2 className="text-2xl font-bold">Live & upcoming</h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-800/70 px-3 py-2 text-sm text-slate-300">
                  All leagues <ChevronDown className="h-4 w-4" />
                </button>
              </div>
              <MatchTabs />
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {matches.map((match) => (
                  <MatchCard key={`${match.home}-${match.away}`} match={match} />
                ))}
              </div>
            </section>

            <section className="panel p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Curated feed</p>
                  <h2 className="text-2xl font-bold">News & reports</h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-800/70 px-3 py-2 text-sm text-slate-300">
                  Latest <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-4">
                {isLoading ? (
                  <div className="text-sm text-slate-400">Loading fixtures and stories…</div>
                ) : (
                  feedItems.map((item) => (
                    <FeedCard key={item.title} {...item} />
                  ))
                )}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="panel p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Transfer hub</p>
                  <h2 className="text-xl font-bold">Market pulse</h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-slate-800/70 px-2.5 py-2 text-xs text-slate-300">
                  Filters <CircleDashed className="h-3.5 w-3.5" />
                </button>
              </div>
              <TransferTicker items={transferItems} />
            </div>

            <div className="panel p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Performance</p>
                  <h2 className="text-xl font-bold">Top 5 teams</h2>
                </div>
                <Zap className="h-5 w-5 text-amber-300" />
              </div>
              <div className="space-y-3">
                {[
                  ['Man City', 87],
                  ['Inter', 84],
                  ['Real Madrid', 83],
                  ['Arsenal', 81],
                  ['Bayern', 79]
                ].map(([team, rating], idx) => (
                  <div key={team} className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold text-sky-300">{idx + 1}</div>
                    <div className="flex-1">
                      <p className="font-medium">{team}</p>
                      <p className="text-xs text-slate-400">Form rating</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-emerald-300">{rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Matchday</p>
                  <h2 className="text-xl font-bold">Fixture watch</h2>
                </div>
                <CalendarClock className="h-5 w-5 text-sky-300" />
              </div>
              <div className="space-y-3">
                {[
                  ['Bayern vs Dortmund', 'Today • 20:00'],
                  ['Liverpool vs Chelsea', 'Tomorrow • 17:30'],
                  ['Atalanta vs Roma', 'Friday • 19:45']
                ].map(([match, time]) => (
                  <div key={match} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/60 p-3">
                    <span className="text-sm font-medium">{match}</span>
                    <span className="text-xs text-slate-400">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
