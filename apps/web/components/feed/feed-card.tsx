type FeedCardProps = {
  tag: string;
  title: string;
  summary: string;
  time: string;
  tone: 'emerald' | 'sky' | 'amber';
};

const toneMap = {
  emerald: 'border-emerald-400/20 bg-emerald-500/5 text-emerald-200',
  sky: 'border-sky-400/20 bg-sky-500/5 text-sky-200',
  amber: 'border-amber-400/20 bg-amber-500/5 text-amber-200'
};

export default function FeedCard({ tag, title, summary, time, tone }: FeedCardProps) {
  return (
    <article className="flex gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
      <div className={`chip border ${toneMap[tone]}`}>{tag}</div>
      <div className="flex-1">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold leading-snug">{title}</h3>
        </div>
        <p className="text-sm leading-6 text-slate-300">{summary}</p>
        <div className="mt-3 text-[11px] uppercase tracking-[0.14em] text-slate-500">{time}</div>
      </div>
    </article>
  );
}
