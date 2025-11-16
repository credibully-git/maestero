import { useState } from "react";

const METRICS = [
  { label: "Total views", value: "1.2M", delta: +15.2 },
  { label: "Total likes", value: "89.4K", delta: +8.9 },
  { label: "Total comments", value: "5,782", delta: -2.1 },
  { label: "Follower growth", value: "1,230", delta: +22.5 },
];

const AUDIENCE_SEGMENTS = [
  { segment: "18–24", share: 45 },
  { segment: "25–34", share: 30 },
  { segment: "35–44", share: 15 },
  { segment: "Other", share: 10 },
];

const HASHTAGS = [
  { tag: "#AITools", posts: "1.2M", width: "w-4/5" },
  { tag: "#CreatorTech", posts: "890K", width: "w-3/4" },
  { tag: "#ShortsTips", posts: "650K", width: "w-2/3" },
  { tag: "#TikTokGrowth", posts: "420K", width: "w-1/2" },
];

const PERFORMANCE_TABS = ["Views", "Likes", "Followers"] as const;

export default function Analytics() {
  const [activeTab, setActiveTab] = useState<(typeof PERFORMANCE_TABS)[number]>("Views");

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 max-w-3xl space-y-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-violet-400">Insights</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Analytics</h1>
        </div>
        <p className="text-sm text-zinc-400">A comprehensive overview of your social media performance.</p>
      </header>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((metric) => (
          <article key={metric.label} className="rounded-2xl border border-white/5 bg-zinc-900/80 p-5 shadow-sm">
            <p className="text-xs uppercase tracking-wide text-zinc-500">{metric.label}</p>
            <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
            <p className={`mt-1 text-sm ${metric.delta >= 0 ? "text-emerald-400" : "text-amber-400"}`}>
              {metric.delta >= 0 ? "+" : ""}
              {metric.delta}%
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Performance over time</h2>
              <p className="text-xs text-zinc-500">How your content is trending week over week.</p>
            </div>
            <div className="flex gap-2">
              {PERFORMANCE_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                      isActive ? "bg-violet-600 text-white" : "bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-6 flex h-64 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-zinc-950/70 text-sm text-zinc-500">
            Chart placeholder — {activeTab.toLowerCase()} data visualization will be wired later.
          </div>
          <p className="mt-3 text-xs text-zinc-500">TODO: integrate with analytics API (e.g., Recharts/Chart.js) for real graphs.</p>
        </article>

        <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-white">Audience demographics</h2>
          <p className="mt-1 text-xs text-zinc-500">Where your viewers are clustered right now.</p>
          <ul className="mt-5 space-y-3 text-sm">
            {AUDIENCE_SEGMENTS.map((segment) => (
              <li key={segment.segment} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-violet-500" />
                  <span>{segment.segment}</span>
                </div>
                <span className="text-zinc-400">{segment.share}%</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-8 rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
        <h2 className="text-sm font-semibold text-white">Trending hashtags</h2>
        <p className="mt-1 text-xs text-zinc-500">Common topics driving reach this week.</p>
        <div className="mt-5 space-y-4">
          {HASHTAGS.map((hashtag) => (
            <div key={hashtag.tag}>
              <div className="flex items-center justify-between text-sm text-zinc-300">
                <p>{hashtag.tag}</p>
                <span className="text-xs text-zinc-500">{hashtag.posts}</span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-zinc-800">
                <div className={`h-full rounded-full bg-violet-500 ${hashtag.width}`} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-zinc-500">TODO: pull real hashtag stats once analytics backend is available.</p>
      </section>
    </main>
  );
}
