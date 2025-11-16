import { useMemo, useState } from "react";

type TrendTopic = {
  id: string;
  title: string;
  description: string;
  platform: "TikTok" | "YouTube Shorts";
  score: number;
  lastUpdated: string;
  category: "Business" | "Finance" | "Lifestyle" | "Motivation" | "Tech" | "General trends";
};

const TREND_TOPICS: TrendTopic[] = [
  {
    id: "trend-1",
    title: "Loopable productivity tips",
    description: "Creators are posting rapid-fire clips showing morning setups and desk tours.",
    platform: "TikTok",
    score: 92,
    lastUpdated: "2 hours ago",
    category: "Lifestyle",
  },
  {
    id: "trend-2",
    title: "AI-generated thumbnails",
    description: "Shorts highlighting thumbnail redesigns and CTR improvements are spiking.",
    platform: "YouTube Shorts",
    score: 88,
    lastUpdated: "4 hours ago",
    category: "Tech",
  },
  {
    id: "trend-3",
    title: "Finance myth debunk",
    description: "Quick explainers busting viral money myths are spreading fast.",
    platform: "TikTok",
    score: 73,
    lastUpdated: "Yesterday",
    category: "Finance",
  },
  {
    id: "trend-4",
    title: "Creator mental health check",
    description: "Audience-engagement stories about burnout recovery are gaining saves.",
    platform: "TikTok",
    score: 81,
    lastUpdated: "3 hours ago",
    category: "Lifestyle",
  },
  {
    id: "trend-5",
    title: "Top 3 SaaS predictions",
    description: "Fast-paced roundups about B2B SaaS markets trending on Shorts.",
    platform: "YouTube Shorts",
    score: 67,
    lastUpdated: "Today",
    category: "Business",
  },
  {
    id: "trend-6",
    title: "Motivation check-in duet",
    description: "Shared audio challenges where creators show before/after journeys.",
    platform: "TikTok",
    score: 85,
    lastUpdated: "6 hours ago",
    category: "Motivation",
  },
  {
    id: "trend-7",
    title: "Side hustle breakdown",
    description: "Creators detail second-income ideas with revenue snapshots.",
    platform: "YouTube Shorts",
    score: 79,
    lastUpdated: "12 hours ago",
    category: "Business",
  },
  {
    id: "trend-8",
    title: "Macro vs. micro trends explanation",
    description: "Educational pieces clarifying how to spot trends early.",
    platform: "TikTok",
    score: 61,
    lastUpdated: "Yesterday",
    category: "General trends",
  },
];

const TIME_WINDOWS = ["Past 24 hours", "Past 3 days", "Past 7 days"] as const;
const CATEGORIES = ["Business", "Finance", "Lifestyle", "Motivation", "Tech", "General trends"] as const;

export default function Discover() {
  const [platform, setPlatform] = useState<TrendTopic["platform"]>("TikTok");
  const [timeWindow, setTimeWindow] = useState<(typeof TIME_WINDOWS)[number]>("Past 24 hours");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("General trends");

  const filteredTopics = useMemo(() => {
    return TREND_TOPICS.filter((topic) => topic.platform === platform);
  }, [platform]);

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.35em] text-violet-400">Insights</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Discover what&apos;s trending</h1>
        <p className="mt-3 text-sm text-zinc-400">
          Scan emerging topics, virality scores, and platform-specific prompts. Everything is mock data until real trend
          APIs are wired in.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[280px,1fr]">
        {/* Filters Column */}
        <aside className="rounded-2xl border border-white/5 bg-zinc-900/60 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-white">Filters</h2>
          <section className="mt-5 space-y-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Platform</p>
            <div className="grid grid-cols-2 gap-2">
              {(["TikTok", "YouTube Shorts"] as const).map((p) => {
                const isActive = p === platform;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "border-violet-500 bg-violet-600/20 text-violet-100"
                        : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-violet-100"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="mt-6 space-y-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Time window</p>
            <select
              value={timeWindow}
              onChange={(event) => setTimeWindow(event.target.value as (typeof TIME_WINDOWS)[number])}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            >
              {TIME_WINDOWS.map((window) => (
                <option key={window} value={window}>
                  {window}
                </option>
              ))}
            </select>
            <p className="text-xs text-zinc-500">TODO: Apply time filtering when backend hooks up.</p>
          </section>

          <section className="mt-6 space-y-3">
            <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Topic category</p>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as (typeof CATEGORIES)[number])}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <p className="text-xs text-zinc-500">TODO: Use category selection to drill down recommendations later.</p>
          </section>
        </aside>

        {/* Trends Grid */}
        <section>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {(filteredTopics.length ? filteredTopics : TREND_TOPICS).map((topic) => (
              <article key={topic.id} className="rounded-2xl border border-white/5 bg-zinc-900/70 p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs uppercase tracking-wide text-zinc-500">
                  <span>{topic.lastUpdated}</span>
                  <span className="rounded-full bg-zinc-800 px-3 py-1 text-[0.65rem] text-zinc-300">{topic.category}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{topic.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{topic.description}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                  <span className={getScoreBadge(topic.score)}>{topic.score} Virality</span>
                  <span className="rounded-full bg-violet-600/20 px-3 py-1 text-xs font-semibold text-violet-200">
                    {topic.platform}
                  </span>
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-xl border border-violet-600/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-violet-200 hover:border-violet-500 hover:text-white"
                >
                  Send to Generate
                </button>
                <p className="mt-1 text-[11px] uppercase tracking-widest text-zinc-500">
                  TODO: Prefill Generate page prompt with this topic.
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function getScoreBadge(score: number) {
  if (score >= 85) return "rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-300";
  if (score >= 70) return "rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-300";
  return "rounded-full bg-zinc-700/40 px-3 py-1 text-xs font-semibold text-zinc-200";
}
