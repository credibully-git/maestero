import { useNavigate } from "react-router-dom";
import { useDraftContext } from "../context/DraftContext";
import type { ContentType, DraftStatus, PlatformType } from "../context/DraftContext";

export default function Library() {
  const navigate = useNavigate();
  const { drafts, setCurrentDraftById } = useDraftContext();

  const formatUpdatedAt = (iso: string): string => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const contentTypeLabel = (type: ContentType): string => {
    const map: Record<ContentType, string> = {
      video_script: "Script",
      caption: "Caption",
      hook_ideas: "Hooks",
      top_5_list: "Top 5 List",
    };
    return map[type];
  };

  const platformLabel = (platform: PlatformType): string =>
    platform === "tiktok" ? "TikTok" : "YouTube Shorts";

  const statusLabel = (status: DraftStatus): string =>
    status.charAt(0).toUpperCase() + status.slice(1);

  const handleOpen = (id: string) => {
    setCurrentDraftById(id);
    navigate("/review");
  };

  if (drafts.length === 0) {
    return (
      <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
        <header className="mb-8 space-y-3">
          <h1 className="text-3xl font-semibold text-white">Library</h1>
          <p className="text-sm text-zinc-400">Browse and manage your saved drafts and approved content.</p>
        </header>
        <section className="rounded-2xl border border-white/5 bg-zinc-900/70 p-8 text-center">
          <h2 className="text-lg font-semibold text-white">No content yet</h2>
          <p className="mt-2 text-sm text-zinc-400">You have not saved any drafts or approved content.</p>
          <button
            type="button"
            onClick={() => navigate("/generate")}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Create with Generate
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold text-white">Library</h1>
        <p className="text-sm text-zinc-400">Browse and manage your saved drafts and approved content.</p>
      </header>

      <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            type="search"
            placeholder="Search by title or keyword"
            className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 md:flex-1"
          />
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <select className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30">
              <option>All statuses</option>
              <option>Draft</option>
              <option>Approved</option>
            </select>
            <select className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30">
              <option>All platforms</option>
              <option>TikTok</option>
              <option>YouTube Shorts</option>
            </select>
          </div>
        </div>
        <p className="mt-2 text-xs text-zinc-500">TODO: Wire filters to real data.</p>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-sm text-zinc-300">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
                <th className="px-4 py-2">Title</th>
                <th className="px-4 py-2">Type</th>
                <th className="px-4 py-2">Platform</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Last updated</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {drafts.map((draft) => (
                <tr key={draft.id} className="bg-zinc-900/50">
                  <td className="px-4 py-3 font-medium text-white">{draft.title}</td>
                  <td className="px-4 py-3">{contentTypeLabel(draft.contentType)}</td>
                  <td className="px-4 py-3">{platformLabel(draft.platform)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        draft.status === "approved"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-zinc-700/40 text-zinc-200"
                      }`}
                    >
                      {statusLabel(draft.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{formatUpdatedAt(draft.updatedAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleOpen(draft.id)}
                      className="text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-white"
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
