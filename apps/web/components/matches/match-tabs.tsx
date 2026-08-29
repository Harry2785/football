'use client';

import { useState } from 'react';

const tabs = ['Live', 'Upcoming', 'Finished', 'Top Leagues'];

export default function MatchTabs() {
  const [active, setActive] = useState('Live');

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => setActive(tab)}
          className={[
            'rounded-full border px-3 py-1.5 text-sm transition',
            active === tab
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              : 'border-white/10 bg-slate-800/70 text-slate-300 hover:bg-slate-700/70'
          ].join(' ')}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
