import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import maestroLogo from "../assets/maestero-logo.png";
import { useDraftContext } from "../context/DraftContext";
import type { ContentType, PlatformType } from "../context/DraftContext";

const ideaTabs = [
  { id: "new", label: "New Idea" },
  { id: "trending", label: "Trending Topics" },
] as const;

const platforms = ["TikTok", "YouTube Shorts"] as const;

const contentTypes = ["Video Script", "Caption", "Hook Ideas", "Top 5 List"] as const;

const tones = [
  "Energetic and fun",
  "Educational and clear",
  "Bold and punchy",
  "Inspirational",
  "Professional",
] as const;

export default function Generate() {
  const { createDraft, currentDraft } = useDraftContext();
  const navigate = useNavigate();
  const [activeIdeaTab, setActiveIdeaTab] = useState<(typeof ideaTabs)[number]["id"]>("new");
  const [platform, setPlatform] = useState<(typeof platforms)[number]>("TikTok");
  const [contentType, setContentType] = useState<(typeof contentTypes)[number]>("Video Script");
  const [tone, setTone] = useState<string>("");
  const [creativity, setCreativity] = useState<number>(50);
  const [prompt, setPrompt] = useState<string>("");
  const promptRef = useRef<HTMLTextAreaElement | null>(null);

  const mapPlatformToType = (value: (typeof platforms)[number]): PlatformType => {
    return value === "TikTok" ? "tiktok" : "youtube";
  };

  const mapContentTypeToType = (value: (typeof contentTypes)[number]): ContentType => {
    switch (value) {
      case "Video Script":
        return "video_script";
      case "Caption":
        return "caption";
      case "Hook Ideas":
        return "hook_ideas";
      case "Top 5 List":
        return "top_5_list";
      default:
        return "caption";
    }
  };

  const buildBody = (variantLabel: string, promptText: string) => {
    const platformLabel = platform;
    const contentTypeLabel = contentType;
    const selectedTone = tone || "Balanced storytelling";
    const promptSnippet = promptText.trim().slice(0, 60);

    return [
      `Platform: ${platformLabel}`,
      `Content Type: ${contentTypeLabel}`,
      `Tone & Style: ${selectedTone}`,
      "",
      `${variantLabel} ${contentTypeLabel.toLowerCase()} for your ${platformLabel} content about "${promptSnippet}".`,
      "",
      "Hook:",
      "Stop scrolling—this idea drops a quick win in under 30 seconds.",
      "",
      "Body:",
      "1. Lead with a relatable pain point your audience feels every day.",
      "2. Reveal the unexpected fix using a prop or on-screen text.",
      "3. Close with a crisp CTA that teases part two.",
      "",
      "[Mock generated text. TODO: replace with real AI generation from backend.]",
    ].join("\n");
  };

  const handleGenerate = () => {
    const rawPrompt = promptRef.current?.value ?? prompt;
    const trimmed = rawPrompt.trim();

    if (!trimmed || trimmed.length < 5) {
      window.alert("Please enter a longer idea or prompt before generating.");
      return;
    }

    const body = buildBody("Here is a high-impact", trimmed);

    createDraft({
      platform: mapPlatformToType(platform),
      contentType: mapContentTypeToType(contentType),
      tone: tone || "Balanced storytelling",
      creativity,
      body,
    });

    setPrompt(trimmed);
  };

  const handleRegenerate = () => {
    const trimmed = prompt.trim();

    if (!trimmed || trimmed.length < 5) {
      window.alert("Please enter a prompt before regenerating content.");
      return;
    }

    const body = buildBody("Here is a refreshed", trimmed);

    createDraft({
      platform: mapPlatformToType(platform),
      contentType: mapContentTypeToType(contentType),
      tone: tone || "Balanced storytelling",
      creativity,
      body,
    });
  };

  const hasContent = Boolean(currentDraft?.body.trim());

  const handleContinueToReview = () => {
    if (!currentDraft || !currentDraft.body.trim()) {
      window.alert("Generate content first, then you can review it.");
      return;
    }
    navigate("/review");
  };

  return (
    <section className="min-h-screen bg-zinc-900 px-6 py-10 text-violet-100 sm:px-10">
      <header className="mb-8 max-w-3xl">
        <p className="text-sm uppercase tracking-[0.3em] text-violet-400">Content Studio</p>
        <h1 className="mt-3 text-3xl font-semibold md:text-4xl">Generate</h1>
        <p className="mt-3 text-violet-300">
          Draft social-ready scripts, captions, and hooks using MAESTERO’s upcoming AI workflow. This scaffold keeps the
          layout, validation hooks, and future loading states ready for when data wiring lands.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Column 1 */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-inner shadow-black/20">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">1. Start with an Idea</p>

          <div className="mt-4 rounded-full bg-zinc-900/80 p-1 text-sm">
            <div className="grid grid-cols-2 gap-1">
              {ideaTabs.map((tab) => {
                const isActive = tab.id === activeIdeaTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveIdeaTab(tab.id)}
                    className={`rounded-full px-4 py-2 font-medium transition ${
                      isActive ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-violet-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <label htmlFor="idea-input" className="text-sm font-medium text-violet-200">
              Your Idea or Prompt
            </label>
            <textarea
              id="idea-input"
              ref={promptRef}
              className="min-h-[200px] w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-violet-100 placeholder:text-zinc-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              placeholder="Describe the story, problem, or transformation you want MAESTERO to riff on..."
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
            />
            <p className="text-xs text-zinc-500">
              TODO: Enforce minimum 10 characters and future AI prompt enhancements.
            </p>
          </div>
        </div>

        {/* Column 2 */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-inner shadow-black/20">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">2. Configure your AI</p>

          <div className="mt-5 space-y-5 text-sm">
            <div>
              <span className="text-sm font-medium text-violet-200">Platform</span>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {platforms.map((entry) => {
                  const isActive = entry === platform;
                  return (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setPlatform(entry)}
                      className={`rounded-xl border px-4 py-2 font-medium transition ${
                        isActive
                          ? "border-violet-500 bg-violet-600/20 text-violet-100"
                          : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-violet-100"
                      }`}
                    >
                      {entry}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="content-type" className="text-sm font-medium text-violet-200">
                Content Type
              </label>
              <select
                id="content-type"
                value={contentType}
                onChange={(event) => setContentType(event.target.value as (typeof contentTypes)[number])}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-violet-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              >
                {contentTypes.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="tone-style" className="text-sm font-medium text-violet-200">
                Tone &amp; Style
              </label>
              <select
                id="tone-style"
                value={tone}
                onChange={(event) => setTone(event.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2 text-violet-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
              >
                <option value="">Choose tone…</option>
                {tones.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="creativity" className="text-sm font-medium text-violet-200">
                  Creativity
                </label>
                <span className="text-xs uppercase tracking-widest text-violet-400">Balanced</span>
              </div>
              <input
                id="creativity"
                type="range"
                min={0}
                max={100}
                value={creativity}
                onChange={(event) => setCreativity(Number(event.target.value))}
                className="w-full appearance-none rounded-full bg-zinc-800 accent-violet-500"
              />
              <p className="text-xs text-zinc-500">Current value: {creativity}</p>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="mt-4 w-full rounded-xl bg-violet-600 px-4 py-3 text-base font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
            >
              Generate Content
            </button>
            <p className="text-xs text-zinc-500">
              TODO: Replace with real AI generation call, add loading spinner, and handle API failures gracefully.
            </p>
          </div>
        </div>

        {/* Column 3 */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 shadow-inner shadow-black/20">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">3. Your Generated Content</p>

          <div className="mt-6 flex h-full flex-col rounded-2xl border border-zinc-900 bg-zinc-900/60 p-6">
            {hasContent ? (
              <div className="flex flex-col gap-4 text-sm leading-relaxed text-violet-100">
                <div className="rounded-xl border border-violet-600/30 bg-zinc-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-violet-400">
                  Preview
                </div>
                <pre className="whitespace-pre-wrap text-violet-100">
                  {currentDraft?.body ?? ""}
                </pre>
                <div className="mt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleRegenerate}
                    className="rounded-lg border border-violet-600/40 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-violet-200 transition hover:border-violet-500 hover:text-white"
                  >
                    Regenerate
                  </button>
                  <button
                    type="button"
                    onClick={handleContinueToReview}
                    className="rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-violet-900/40 transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 p-8 text-center">
                <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
                  <img src={maestroLogo} alt="MAESTERO logo" className="h-16 w-16 object-contain" />
                </div>
                <div className="space-y-1">
                  <p className="text-lg font-semibold text-violet-100">Your content will appear here</p>
                  <p className="text-sm text-zinc-400">Hit Generate Content to see the magic happen.</p>
                </div>
              </div>
            )}
            <p className="mt-4 text-xs text-zinc-500">
              TODO: Inject loading shimmer while awaiting responses and toast any save or publish errors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
