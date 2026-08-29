import { Clock3, Goal, ShieldAlert } from 'lucide-react';

export type MatchCardProps = {
  match: {
    league: string;
    status: string;
    minute: string;
    home: string;
    away: string;
    homeScore: number;
    awayScore: number;
    event: string;
    accent: string;
    live: boolean;
  };
};

export default function MatchCard({ match }: MatchCardProps) {
  const accentMap: Record<string, string> = {
    emerald: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200',
    amber: 'border-amber-400/30 bg-amber-500/10 text-amber-200',
    sky: 'border-sky-400/30 bg-sky-500/10 text-sky-200'
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
        <span>{match.league}</span>
        <span className={`rounded-full border px-2 py-1 ${accentMap[match.accent] || accentMap.emerald}`}>
          {match.status}
        </span>
      </div>

      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-xs font-bold text-slate-200">A</div>
          <div>
            <p className="font-semibold">{match.home}</p>
            <p className="text-xs text-slate-400">{match.homeScore}</p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xl font-black">{match.homeScore} - {match.awayScore}</p>
          <div className="mt-1 flex items-center justify-center gap-1 text-[10px] uppercase tracking-[0.14em] text-slate-300">
            <Clock3 className="h-3 w-3" />
            {match.minute}
          </div>
        </div>

        <div className="flex gap-2 text-right">
          <div>
            <p className="font-semibold">{match.away}</p>
            <p className="text-xs text-slate-400">{match.awayScore}</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-xs font-bold text-slate-200">B</div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
        <span className="inline-flex items-center gap-1">
          {match.live ? <Goal className="h-3 w-3 text-emerald-300" /> : <ShieldAlert className="h-3 w-3 text-sky-300" />}
          {match.event}
        </span>
        <button className="text-sky-300 underline-offset-2 hover:underline">View details</button>
      </div>
    </div>
  );
}
