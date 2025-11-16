import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDraftContext } from "../context/DraftContext";

const INITIAL_CAPTION =
  "Stop scrolling â€” hereâ€™s the fastest way to storyboard your next short in under 3 minutes. Tap the beat three times, map the hook, and drop your CTA before the 12 second mark. Your audience will watch to the end, guaranteed.";

const AI_VARIANTS = [
  "Loopable tip: storyboard your short in three beats â€” hook, proof, CTA â€” and keep your jump cuts tight.",
  "Open with 'Hereâ€™s what youâ€™re missing...' then walk viewers through your setup and overlay formula.",
  "Show a side-by-side of your script vs. final video to make the workflow feel repeatable.",
];

const DETAIL_SUMMARY = [
  { label: "Platform", value: "TikTok" },
  { label: "Content Type", value: "Video Script" },
  { label: "Tone & Style", value: "Energetic, helpful, confident" },
  { label: "Creativity Level", value: "Balanced Â· 55" },
];

const assistButtonStyle =
  "rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-violet-500 hover:text-white";

export default function Review() {
  const navigate = useNavigate();
  const { currentDraft, updateCurrentDraft, setStatusForCurrent, discardCurrent } = useDraftContext();
  const [caption, setCaption] = useState<string>(INITIAL_CAPTION);
  const [hashtags, setHashtags] = useState<string>("#StoryboardTips #CreatorOps");

  useEffect(() => {
    if (currentDraft) {
      setCaption(currentDraft.body);
    }
  }, [currentDraft]);

  if (!currentDraft) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold text-white">No draft selected</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Choose a draft from your Library or generate a new one to start reviewing.
          </p>
          <button
            type="button"
            onClick={() => navigate("/generate")}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Create with Generate
          </button>
        </div>
      </main>
    );
  }

  const handleDiscard = () => {
    if (!currentDraft) return;
    if (window.confirm("Discard this draft? This cannot be undone in the current session.")) {
      discardCurrent();
      console.log("Draft discarded:", currentDraft.id);
      navigate("/library");
    }
  };

  const handleSaveDraft = () => {
    if (!currentDraft) return;
    updateCurrentDraft({ body: caption });
    setStatusForCurrent("draft");
    window.alert("Draft saved.");
  };

  const handleApprove = () => {
    if (!currentDraft) return;
    updateCurrentDraft({ body: caption });
    setStatusForCurrent("approved");
    navigate("/publish");
  };

  const handleAssist = (label: string) => {
    console.log(`${label} clicked (TODO: hook up AI transform).`);
  };

  const handleVariant = (variant: string) => {
    setCaption(variant);
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 max-w-3xl space-y-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-violet-400">Finalize</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Review</h1>
        </div>
        <p className="text-sm text-zinc-400">Refine your AI-generated content or regenerate to get new ideas.</p>
        <p className="text-xs text-zinc-500">
          Tweak your script, adjust your caption, or send it back for another AI pass before you publish.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <section className="rounded-xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-white">Preview</h2>
          <p className="mt-1 text-xs text-zinc-500">Your generated short will preview here.</p>
          <div className="mt-4 h-48 rounded-lg bg-gradient-to-br from-violet-700/40 to-zinc-900/90" />
          <p className="mt-3 text-xs text-zinc-500">TODO: Embed actual video/thumbnail preview after media pipeline is ready.</p>
        </section>

        <section className="rounded-xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Edit your caption or script</h2>
              <p className="text-xs text-zinc-500">Keep it concise, helpful, and on-brand.</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-zinc-400" htmlFor="caption-input">
                Caption / Script
              </label>
              <textarea
                id="caption-input"
                value={caption}
                onChange={(event) => {
                  const value = event.target.value;
                  setCaption(value);
                  updateCurrentDraft({ body: value });
                }}
                className="w-full min-h-[220px] resize-y rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                placeholder="Type your edits here..."
              />
              <p className="text-right text-xs text-zinc-500">{caption.length} characters</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-zinc-400" htmlFor="hashtags-input">
                Hashtags
              </label>
              <textarea
                id="hashtags-input"
                value={hashtags}
                onChange={(event) => setHashtags(event.target.value)}
                className="w-full min-h-[80px] resize-y rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
                placeholder="#Example #Storytelling"
              />
              <p className="text-right text-xs text-zinc-500">Suggested max: 10 hashtags</p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm">
              {["Rewrite for clarity", "Make it more punchy", "Balance SEO & voice"].map((label) => (
                <button key={label} type="button" className={assistButtonStyle} onClick={() => handleAssist(label)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <div>
            <h2 className="text-sm font-semibold text-white">Details</h2>
            <p className="text-xs text-zinc-500">These fields will sync with Generate + Draft context.</p>
          </div>
          <dl className="mt-4 space-y-4 text-sm">
            {DETAIL_SUMMARY.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs uppercase tracking-wide text-zinc-500">{label}</dt>
                <dd className="text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-zinc-500">
            TODO: Pull these values from the Generate page state or Supabase draft record.
          </p>

          <div className="mt-6 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-400">Alternative versions</h3>
            {AI_VARIANTS.map((variant) => (
              <div key={variant} className="rounded-lg border border-white/10 bg-zinc-950/60 p-4">
                <p className="text-sm text-zinc-200">{variant}</p>
                <button
                  type="button"
                  className="mt-3 text-xs font-semibold uppercase tracking-wide text-violet-300 hover:text-white"
                  onClick={() => handleVariant(variant)}
                >
                  Use this
                </button>
              </div>
            ))}
            <p className="text-[11px] uppercase tracking-widest text-zinc-500">
              TODO: Variants will come from AI regeneration history.
            </p>
          </div>
        </section>
      </div>

      <section className="mt-8 space-y-3 rounded-xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:space-y-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <button
            type="button"
            onClick={handleDiscard}
            className="w-full rounded-lg border border-red-500/60 px-5 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 sm:w-auto"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="w-full rounded-lg border border-violet-500/60 px-5 py-2 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/10 sm:w-auto"
          >
            Save as Draft
          </button>
        </div>
        <div className="w-full sm:w-auto">
          <button
            type="button"
            onClick={handleApprove}
            className="w-full rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
          >
            Approve and Schedule
          </button>
          <p className="mt-2 text-xs text-zinc-500">
            TODO: Passing this draft to Publish will include actual content metadata once Supabase is online.
          </p>
        </div>
      </section>
      <p className="mt-2 text-xs text-zinc-500">
        Draft saving will be wired to your Library once Draft context + Supabase integration land.
      </p>
    </main>
  );
}

