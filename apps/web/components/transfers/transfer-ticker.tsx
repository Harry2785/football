type TransferItem = {
  type: string;
  player: string;
  club: string;
  fee: string;
  direction: string;
  league: string;
};

export default function TransferTicker({ items }: { items: TransferItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={`${item.player}-${item.club}`} className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-sky-200">
              {item.type}
            </span>
            <span className="text-xs text-slate-400">{item.league}</span>
          </div>
          <p className="font-semibold">{item.player}</p>
          <p className="mt-1 text-sm text-slate-300">{item.club} · {item.fee}</p>
        </div>
      ))}
    </div>
  );
}
