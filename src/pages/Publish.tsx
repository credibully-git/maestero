import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDraftContext } from "../context/DraftContext";
import type { ContentType } from "../context/DraftContext";

type Mode = "now" | "later";

const PLATFORM_OPTIONS = [
  { id: "tiktok", label: "TikTok", handle: "@maestero.ai" },
  { id: "youtube", label: "YouTube Shorts", handle: "@maesterohq" },
];

const contentTypeLabelMap: Record<ContentType, string> = {
  video_script: "Video Script",
  caption: "Caption",
  hook_ideas: "Hook Ideas",
  top_5_list: "Top 5 List",
};

export default function Publish() {
  const navigate = useNavigate();
  const { currentDraft, setStatusForCurrent } = useDraftContext();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [mode, setMode] = useState<Mode>("now");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const togglePlatform = (id: string) => {
    setSelectedPlatforms((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  };

  const handleSchedule = () => {
    if (!currentDraft) {
      window.alert("No draft selected to schedule. Please approve a draft from Review first.");
      return;
    }

    if (selectedPlatforms.length === 0) {
      window.alert("Select at least one platform to schedule.");
      return;
    }

    if (mode === "later" && (!date || !time)) {
      window.alert("Please choose a date and time to schedule.");
      return;
    }

    setStatusForCurrent("scheduled");

    console.log("Scheduled mock post", {
      draftId: currentDraft.id,
      platforms: selectedPlatforms,
      mode,
      date,
      time,
    });
    // TODO: Replace console log with actual publish API call once backend is wired.
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 max-w-3xl space-y-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-violet-400">Launch</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Publish</h1>
        </div>
        <p className="text-sm text-zinc-400">Choose where and when your content goes live.</p>
      </header>

      <section className="grid grid-cols-1 gap-8 xl:grid-cols-3">
        <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm xl:col-span-2">
          <h2 className="text-lg font-semibold text-white">Content to publish</h2>
          <p className="mt-1 text-sm text-zinc-400">Preview the caption or script you are sending to Publish.</p>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">Platform / type</p>
              {currentDraft ? (
                <p className="mt-1 text-sm text-white">
                  {currentDraft.platform === "tiktok" ? "TikTok" : "YouTube Shorts"} ·{" "}
                  {contentTypeLabelMap[currentDraft.contentType]}
                </p>
              ) : (
                <p className="mt-1 text-sm text-white">TikTok · Short-form video</p>
              )}
            </div>
            <div className="max-h-56 overflow-y-auto rounded-2xl border border-white/5 bg-zinc-950/80 p-4 text-sm leading-relaxed text-zinc-200">
              {currentDraft ? (
                <pre className="whitespace-pre-wrap text-zinc-200">{currentDraft.body}</pre>
              ) : (
                <>
                  Your final content from Review will appear here in a later version. This mock text stands in for the
                  approved caption or script and helps you confirm everything is on-brand before distributing it.
                </>
              )}
            </div>
            {!currentDraft && (
              <p className="text-xs text-zinc-500">
                No approved draft selected.{" "}
                <button
                  type="button"
                  onClick={() => navigate("/review")}
                  className="text-violet-300 hover:text-violet-100 underline"
                >
                  Go to Review
                </button>{" "}
                or{" "}
                <button
                  type="button"
                  onClick={() => navigate("/generate")}
                  className="text-violet-300 hover:text-violet-100 underline"
                >
                  Create with Generate
                </button>
                .
              </p>
            )}
          </div>
        </article>

        <div className="space-y-6">
          <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-white">Channels</h3>
            <p className="mt-1 text-xs text-zinc-500">Select at least one connected account.</p>
            <div className="mt-4 space-y-4">
              {PLATFORM_OPTIONS.map((platform) => {
                const checked = selectedPlatforms.includes(platform.id);
                return (
                  <label
                    key={platform.id}
                    className="flex cursor-pointer items-center justify-between rounded-xl border border-white/5 bg-zinc-950/70 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{platform.label}</p>
                      <p className="text-xs text-zinc-500">{platform.handle} · connected</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => togglePlatform(platform.id)}
                      className="h-5 w-5 rounded border-white/20 bg-zinc-900 text-violet-500 focus:ring-violet-500"
                    />
                  </label>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => console.log("TODO: open settings to manage accounts")}
              className="mt-4 text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-violet-100"
            >
              Manage accounts in Settings
            </button>
          </article>

          <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-white">Schedule</h3>
            <p className="mt-1 text-xs text-zinc-500">Post immediately or pick a date/time.</p>
            <div className="mt-4 flex gap-3">
              {(["now", "later"] as Mode[]).map((option) => {
                const isActive = mode === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMode(option)}
                    className={`flex-1 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? "border-violet-500 bg-violet-600/30 text-white"
                        : "border-white/10 bg-zinc-950 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {option === "now" ? "Post now" : "Schedule for later"}
                  </button>
                );
              })}
            </div>
            {mode === "later" && (
              <div className="mt-4 space-y-3">
                <label className="text-xs text-zinc-400">
                  Publish date
                  <input
                    type="date"
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </label>
                <label className="text-xs text-zinc-400">
                  Publish time
                  <input
                    type="time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                  />
                </label>
                <p className="text-xs text-zinc-500">
                  TODO: Validate that scheduled times are in the future once backend enforcement exists.
                </p>
              </div>
            )}
          </article>
        </div>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <button
          type="button"
          onClick={handleSchedule}
          className="w-full rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40 sm:w-auto"
        >
          Schedule
        </button>
      </div>
    </main>
  );
}
