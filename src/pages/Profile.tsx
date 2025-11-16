import { useState } from "react";

const PROFILE_TABS = ["User", "Brand"] as const;

export default function Profile() {
  const [activeTab, setActiveTab] = useState<(typeof PROFILE_TABS)[number]>("User");

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold text-white">Profile</h1>
        <p className="text-sm text-zinc-400">Manage your user details and your brand profile.</p>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[220px,1fr]">
        <aside className="rounded-2xl border border-white/5 bg-zinc-900/80 p-4 shadow-sm">
          <nav className="space-y-2 text-sm">
            {PROFILE_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`w-full rounded-xl px-4 py-2 font-semibold transition ${
                    isActive ? "bg-violet-600 text-white" : "bg-zinc-950 text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>
        </aside>

        <div>
          {activeTab === "User" ? <UserProfileCard /> : <BrandProfileCard />}
        </div>
      </section>
    </main>
  );
}

function UserProfileCard() {
  return (
    <article className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-4">
      <header>
        <h2 className="text-sm font-semibold text-white">User profile</h2>
        <p className="text-xs text-zinc-500">Information tied to your MAESTERO login.</p>
      </header>

      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-600/30 text-xl font-semibold text-white">
          MA
        </div>
        <button
          type="button"
          onClick={() => console.log("TODO: upload avatar")}
          className="rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-200 hover:border-violet-500 hover:text-white"
        >
          Upload image
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-xs text-zinc-400">
          Display name
          <input
            type="text"
            defaultValue="Alex Rivera"
            className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
          />
        </label>
        <label className="text-xs text-zinc-400">
          Email
          <input
            type="email"
            value="alex@maestero.ai"
            readOnly
            className="mt-1 w-full rounded-lg border border-white/5 bg-zinc-900 px-3 py-2 text-sm text-zinc-500"
          />
        </label>
      </div>
      <p className="text-xs text-zinc-500">TODO: Sync user details with Supabase Auth profile.</p>
    </article>
  );
}

function BrandProfileCard() {
  const [activeSection, setActiveSection] = useState<"logos" | "character" | "voice" | "assets">("logos");

  return (
    <article className="space-y-6">
      <div className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
        <header className="space-y-2">
          <h2 className="text-sm font-semibold text-white">Brand</h2>
          <p className="text-xs text-zinc-500">Configure the brand identity MAESTERO will use for generation.</p>
        </header>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <label className="text-xs text-zinc-400">
            Brand name
            <input
              type="text"
              defaultValue="MAESTERO"
              className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            />
          </label>
          <label className="text-xs text-zinc-400">
            Primary color
            <div className="mt-1 flex items-center gap-2">
              <input type="color" defaultValue="#8c2bee" className="h-8 w-10 rounded border border-white/10 bg-transparent" />
              <input
                type="text"
                defaultValue="#8C2BEE"
                className="flex-1 rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
          </label>
          <label className="text-xs text-zinc-400">
            Accent color
            <div className="mt-1 flex items-center gap-2">
              <input type="color" defaultValue="#f97316" className="h-8 w-10 rounded border border-white/10 bg-transparent" />
              <input
                type="text"
                defaultValue="#F97316"
                className="flex-1 rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
              />
            </div>
          </label>
          <label className="text-xs text-zinc-400">
            Font display
            <input
              type="text"
              defaultValue="Spline Sans"
              readOnly
              className="mt-1 w-full rounded-lg border border-white/5 bg-zinc-900 px-3 py-2 text-sm text-zinc-400"
            />
          </label>
        </div>
      </div>

      <div className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          {[
            { id: "logos", label: "Logos" },
            { id: "character", label: "Character" },
            { id: "voice", label: "Voice & style" },
            { id: "assets", label: "Assets" },
          ].map((section) => {
            const active = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id as typeof activeSection)}
                className={`rounded-full px-4 py-1 transition ${
                  active ? "bg-violet-600 text-white" : "bg-zinc-900 text-zinc-400 hover:text-white"
                }`}
              >
                {section.label}
              </button>
            );
          })}
        </div>

        {activeSection === "logos" && <LogosSection />}
        {activeSection === "character" && <CharacterSection />}
        {activeSection === "voice" && <VoiceSection />}
        {activeSection === "assets" && <AssetsSection />}
      </div>
    </article>
  );
}

function LogosSection() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {["Primary logo", "Secondary logo", "Favicon"].map((label) => (
        <div key={label} className="rounded-xl border border-white/10 bg-zinc-950/80 p-4 text-sm text-zinc-300">
          <p className="font-semibold text-white">{label}</p>
          <p className="mt-1 text-xs text-zinc-500">Upload or drag a file.</p>
          <button
            type="button"
            onClick={() => console.log(`TODO: upload ${label}`)}
            className="mt-4 w-full rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-200 hover:border-violet-500 hover:text-white"
          >
            Upload
          </button>
        </div>
      ))}
    </div>
  );
}

function CharacterSection() {
  return (
    <div className="space-y-4 text-sm">
      <div className="rounded-xl border border-white/10 bg-zinc-950/80 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Character art</p>
        <div className="mt-3 flex h-32 items-center justify-center rounded-lg border border-dashed border-white/10 bg-zinc-900/60 text-zinc-500">
          TODO: Upload character image
        </div>
        <button
          type="button"
          onClick={() => console.log("TODO: upload character art")}
          className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-200 hover:border-violet-500 hover:text-white"
        >
          Upload image
        </button>
      </div>
      <label className="text-xs text-zinc-400">
        Character name
        <input
          type="text"
          defaultValue="MAESTERO Guide"
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
        />
      </label>
      <label className="text-xs text-zinc-400">
        Character description
        <textarea
          defaultValue="A witty, warm guide who helps creators plan their next short form video."
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
          rows={4}
        />
      </label>
    </div>
  );
}

function VoiceSection() {
  return (
    <div className="grid gap-4 text-sm md:grid-cols-2">
      <label className="text-xs text-zinc-400 md:col-span-2">
        Tone keywords
        <input
          type="text"
          defaultValue="Energetic, helpful, confident"
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
        />
      </label>
      <label className="text-xs text-zinc-400">
        Default hashtags
        <textarea
          defaultValue="#CreatorOps #Shortform #Storylab"
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
          rows={3}
        />
      </label>
      <label className="text-xs text-zinc-400">
        Default call-to-action
        <textarea
          defaultValue="Remind viewers to save for later and follow for next week’s drop."
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
          rows={3}
        />
      </label>
      <label className="text-xs text-zinc-400 md:col-span-2">
        Caption template
        <textarea
          defaultValue="Hook → proof → CTA. Include a save/share prompt and tease the next short."
          className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
          rows={4}
        />
      </label>
      <p className="md:col-span-2 text-xs text-zinc-500">TODO: Persist voice presets to Supabase brand settings.</p>
    </div>
  );
}

function AssetsSection() {
  return (
    <div className="grid gap-4 text-sm sm:grid-cols-2">
      {[
        { label: "Brand kit", action: "Upload brand kit" },
        { label: "Watermark overlay", action: "Upload watermark" },
        { label: "Intro video", action: "Upload intro" },
        { label: "Outro video", action: "Upload outro" },
      ].map((asset) => (
        <div key={asset.label} className="rounded-xl border border-white/10 bg-zinc-950/80 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">{asset.label}</p>
          <p className="mt-2 text-xs text-zinc-400">No file uploaded.</p>
          <button
            type="button"
            onClick={() => console.log(`TODO: ${asset.action}`)}
            className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-200 hover:border-violet-500 hover:text-white"
          >
            {asset.action}
          </button>
        </div>
      ))}
    </div>
  );
}
