import maesteroLogo from "../assets/maestero-logo.png";

type DraftItem = {
  id: string;
  title: string;
  platform: "TikTok" | "YouTube Shorts";
  status: "Editing" | "Scheduled" | "Draft";
  updatedAt: string;
  workspaceId: string; // workspaceId prepares this mock draft for multi-workspace support
};

type Recommendation = {
  id: string;
  title: string;
  reason: string;
  suggestedPlatform: "TikTok" | "YouTube Shorts";
};

type MicroTrend = {
  id: string;
  hashtag: string;
  platform: "TikTok" | "YouTube";
  growthPercent: number;
  velocityLabel: "Rising" | "Spiking" | "Cooling";
};

type BrandProfile = {
  name: string;
  primaryColorHex: string;
  voicePreset: string;
  stylePreset: string;
  logoSrc: string;
};

const MOCK_DRAFTS: DraftItem[] = [
  {
    id: "draft-1",
    title: "AI Thumbnail Tips",
    platform: "YouTube Shorts",
    status: "Editing",
    updatedAt: "2 hours ago",
    workspaceId: "default-workspace",
  },
  {
    id: "draft-2",
    title: "Creator Burnout Mini",
    platform: "TikTok",
    status: "Scheduled",
    updatedAt: "Yesterday",
    workspaceId: "default-workspace",
  },
  {
    id: "draft-3",
    title: "Behind-the-scenes script",
    platform: "TikTok",
    status: "Draft",
    updatedAt: "3 days ago",
    workspaceId: "default-workspace",
  },
];

const MOCK_RECOMMENDATIONS: Recommendation[] = [
  {
    id: "rec-1",
    title: "Try a behind-the-scenes clip about your editing setup",
    reason: "Your last educational short had 2.1x saves",
    suggestedPlatform: "TikTok",
  },
  {
    id: "rec-2",
    title: "Share a 15s summary of your top newsletter insight",
    reason: "Thought-leadership posts are getting +34% watch time",
    suggestedPlatform: "YouTube Shorts",
  },
];

const MOCK_MICRO_TRENDS: MicroTrend[] = [
  { id: "trend-1", hashtag: "#AIThumbnails", platform: "YouTube", growthPercent: 256, velocityLabel: "Spiking" },
  { id: "trend-2", hashtag: "#LoopableStories", platform: "TikTok", growthPercent: 142, velocityLabel: "Rising" },
  { id: "trend-3", hashtag: "#CreatorOps", platform: "TikTok", growthPercent: 88, velocityLabel: "Cooling" },
];

const BRAND_PROFILE: BrandProfile = {
  name: "MAESTERO",
  primaryColorHex: "#8C2BEE",
  voicePreset: "Witty, bold, and clear",
  stylePreset: "Dark, cinematic, creator-focused",
  logoSrc: maesteroLogo,
};
// TODO: Replace with real brand data from the Profile page / Supabase later.

const STATUS_STYLES: Record<DraftItem["status"], string> = {
  Editing: "bg-violet-500/20 text-violet-200",
  Scheduled: "bg-sky-500/20 text-sky-200",
  Draft: "bg-zinc-700/50 text-zinc-300",
};

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8">
        <p className="text-xs uppercase tracking-[0.35em] text-violet-400">Control Center</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400">
          Your snapshot of campaigns, drafts, and performance. Everything here is mock data for now—connect Supabase and
          analytics later.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Row 1 */}
        <section className="lg:col-span-2">
          <DashboardCard
            title="Continue Where You Left Off"
            subtitle="Jump back into your most recent drafts and scheduled posts."
            actionLabel="View all in Library"
          >
            <ul className="space-y-4">
              {MOCK_DRAFTS.map((draft) => (
                <li key={draft.id} className="flex items-center justify-between rounded-xl bg-zinc-900/50 p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/5 bg-zinc-950 text-sm font-semibold text-zinc-200">
                      {draft.platform === "TikTok" ? "T" : "Y"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{draft.title}</p>
                      <p className="text-xs text-zinc-500">Updated {draft.updatedAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[draft.status]}`}>
                      {draft.status}
                    </span>
                    <button
                      type="button"
                      className="text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-violet-100"
                    >
                      Resume
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </DashboardCard>
        </section>

        <section className="lg:col-span-1">
          <DashboardCard title="Recommended For You Today" subtitle="Ideas and prompts based on recent performance.">
            <ul className="space-y-4">
              {MOCK_RECOMMENDATIONS.map((rec) => (
                <li key={rec.id} className="rounded-xl border border-white/5 bg-zinc-900/70 p-4">
                  <p className="text-sm font-semibold text-white">{rec.title}</p>
                  <p className="mt-2 text-xs text-zinc-400">{rec.reason}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-violet-600/20 px-3 py-1 text-xs font-medium text-violet-200">
                      {rec.suggestedPlatform}
                    </span>
                    <button
                      type="button"
                      className="text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-violet-100"
                    >
                      Send to Generate
                    </button>
                  </div>
                  <p className="mt-1 text-[11px] uppercase tracking-widest text-zinc-500">
                    TODO: Prefill generate prompt later
                  </p>
                </li>
              ))}
            </ul>
          </DashboardCard>
        </section>

        {/* Row 2 */}
        <section className="lg:col-span-2">
          <DashboardCard
            title="Your Brand Profile Preview"
            subtitle="A quick look at the brand identity MAESTERO will use when generating content."
          >
            <div className="mt-4 grid items-start gap-6 md:grid-cols-[auto,1fr]">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950">
                  <img
                    src={BRAND_PROFILE.logoSrc}
                    alt={`${BRAND_PROFILE.name} logo`}
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>
                <p className="text-sm font-semibold text-zinc-100">{BRAND_PROFILE.name}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Primary color</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="inline-flex h-4 w-4 rounded-full border border-white/20"
                      style={{ backgroundColor: BRAND_PROFILE.primaryColorHex }}
                    />
                    <span className="text-zinc-100">{BRAND_PROFILE.primaryColorHex}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Voice preset</p>
                  <p className="mt-1 text-zinc-100">{BRAND_PROFILE.voicePreset}</p>
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-zinc-400">Style preset</p>
                  <p className="mt-1 text-zinc-100">{BRAND_PROFILE.stylePreset}</p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-[0.7rem] text-zinc-500">
              Edit your brand details on the Profile page. This preview will be wired to your saved profile later.
            </p>
          </DashboardCard>
        </section>

        <section className="lg:col-span-1">
          <DashboardCard title="Micro-Trends Preview" subtitle="A quick peek at topics gaining momentum.">
            <ul className="space-y-4">
              {MOCK_MICRO_TRENDS.map((trend) => (
                <li key={trend.id} className="rounded-xl border border-white/5 bg-zinc-900/70 p-4">
                  <p className="text-sm font-semibold text-white">{trend.hashtag}</p>
                  <p className="mt-1 text-xs text-zinc-500">{trend.platform}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm font-semibold text-green-400">+{trend.growthPercent}%</span>
                    <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">{trend.velocityLabel}</span>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="mt-4 text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-violet-100"
            >
              View all trends
            </button>
            <p className="mt-1 text-[11px] uppercase tracking-widest text-zinc-500">
              TODO: Powered by trend engine API later
            </p>
          </DashboardCard>
        </section>
      </div>
    </main>
  );
}

type DashboardCardProps = {
  title: string;
  subtitle: string;
  actionLabel?: string;
  children: React.ReactNode;
};

const DashboardCard: React.FC<DashboardCardProps> = ({ title, subtitle, actionLabel, children }) => {
  return (
    <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
        </div>
        {actionLabel ? (
          <button
            type="button"
            className="text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-violet-100"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
      <div className="mt-5">{children}</div>
      <p className="mt-4 text-[11px] uppercase tracking-widest text-zinc-500">
        {/* TODO: Replace mock data with live data once Supabase + analytics services are connected */}
      </p>
    </article>
  );
};
