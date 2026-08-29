'use client';

import { Search, Sparkles } from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

type SearchResult = {
  type: 'Team' | 'Player';
  name: string;
  detail: string;
  score: number;
};

const seedResults: SearchResult[] = [
  { type: 'Team', name: 'Manchester City', detail: 'Premier League • England', score: 98 },
  { type: 'Player', name: 'Phil Foden', detail: 'Midfielder • England', score: 95 },
  { type: 'Team', name: 'Inter Milan', detail: 'Serie A • Italy', score: 92 },
  { type: 'Player', name: 'Virgil van Dijk', detail: 'Defender • Netherlands', score: 89 },
  { type: 'Player', name: 'Jude Bellingham', detail: 'Midfielder • England', score: 97 }
];

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export default function SearchModal() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSuggestions([]);
      return;
    }

    const timeout = window.setTimeout(async () => {
      setLoading(true);
      try {
        const response = await fetch(`${apiBase}/api/v1/search/?query=${encodeURIComponent(trimmed)}&limit=6`, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error('Search failed');
        }
        const payload = await response.json();
        const normalizedResults = [...(payload.grouped_results?.Team ?? []), ...(payload.grouped_results?.Player ?? [])].map((item: any) => ({
          type: item.type,
          name: item.name,
          detail: item.detail,
          score: Number(item.score ?? 0)
        }));
        setResults(normalizedResults.length ? normalizedResults : payload.results ?? []);
        setSuggestions(payload.suggestions ?? []);
      } catch {
        setResults(seedResults.filter((item) => `${item.name} ${item.detail}`.toLowerCase().includes(trimmed.toLowerCase())));
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => window.clearTimeout(timeout);
  }, [query]);

  const groupedResults = useMemo(() => {
    const grouped: Record<string, SearchResult[]> = { Team: [], Player: [] };
    for (const result of results) {
      grouped[result.type]?.push(result);
    }
    return grouped;
  }, [results]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  const showResults = query.trim().length > 0;

  return (
    <div className="relative w-full">
      <input
        value={query}
        onChange={handleChange}
        placeholder="Search teams, players, leagues"
        className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
      />

      {showResults && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] z-20 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/90 shadow-soft">
          <div className="border-b border-white/10 p-3 text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Instant results
          </div>
          <div className="max-h-72 overflow-y-auto p-2">
            {loading ? (
              <div className="p-4 text-sm text-slate-300">Searching…</div>
            ) : (
              <>
                {Object.entries(groupedResults).map(([type, items]) => (
                  items.length > 0 ? (
                    <div key={type} className="mb-2 last:mb-0">
                      <div className="mb-1 px-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">{type}</div>
                      {items.map((item) => (
                        <button
                          key={`${item.type}-${item.name}`}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-800/80"
                          type="button"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-xs font-bold text-sky-300">
                              {item.type === 'Team' ? 'T' : 'P'}
                            </div>
                            <div>
                              <div className="font-medium">{item.name}</div>
                              <div className="text-xs text-slate-400">{item.detail}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-400">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                            {Math.round(item.score)}
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : null
                ))}
                {!results.length && !loading && (
                  <div className="p-4 text-sm text-slate-300">
                    {suggestions.length ? (
                      <div>
                        <div className="mb-2 text-xs uppercase tracking-[0.14em] text-slate-500">Did you mean?</div>
                        <div className="space-y-1">
                          {suggestions.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => setQuery(suggestion)}
                              className="block w-full rounded-lg px-2 py-1.5 text-left text-slate-200 hover:bg-slate-800/80"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      'No matches found. Try a broader search or a popular club name.'
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
