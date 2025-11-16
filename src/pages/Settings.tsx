import { useState } from "react";

export default function Settings() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    system: true,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const Toggle = ({
    active,
    onToggle,
    label,
  }: {
    active: boolean;
    onToggle: () => void;
    label?: string;
  }) => (
    <button
      type="button"
      onClick={onToggle}
      className={`flex items-center rounded-full border border-white/10 px-2 py-1 text-xs font-semibold transition ${
        active ? "bg-violet-600 text-white" : "bg-zinc-900 text-zinc-400"
      }`}
      aria-pressed={active}
    >
      <span
        className={`mr-2 inline-block h-4 w-4 rounded-full transition ${active ? "bg-white" : "bg-zinc-600"}`}
      />
      {label}
    </button>
  );

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold text-white">Settings</h1>
        <p className="text-sm text-zinc-400">Manage your account, preferences, billing, and feedback.</p>
      </header>

      <div className="space-y-6">
        {/* Account settings */}
        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-white">Account settings</h2>
            <p className="text-xs text-zinc-500">Update the basics tied to your login.</p>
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
          <div className="flex flex-wrap gap-4 text-sm">
            <button
              type="button"
              onClick={() => console.log("TODO: open password change flow")}
              className="rounded-lg border border-white/10 px-4 py-2 font-semibold text-zinc-200 hover:border-violet-500 hover:text-white"
            >
              Change password
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400">Two-factor authentication</span>
              <Toggle
                active={twoFactorEnabled}
                onToggle={() => setTwoFactorEnabled((prev) => !prev)}
                label={twoFactorEnabled ? "Active" : "Inactive"}
              />
            </div>
          </div>
          <p className="text-xs text-zinc-500">TODO: Validate password strength and persist 2FA status via Supabase.</p>
        </section>

        {/* App preferences */}
        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-white">App preferences</h2>
            <p className="text-xs text-zinc-500">Personalize your MAESTERO experience.</p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-3">
              <div>
                <p className="font-semibold text-white">Dark mode</p>
                <p className="text-xs text-zinc-500">
                  Dark theme is currently {darkModeEnabled ? "enabled" : "disabled"}.
                </p>
              </div>
              <Toggle
                active={darkModeEnabled}
                onToggle={() => setDarkModeEnabled((prev) => !prev)}
                label={darkModeEnabled ? "On" : "Off"}
              />
            </div>
            <div className="rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-4 space-y-3">
              <p className="text-xs uppercase tracking-wide text-zinc-500">Notifications</p>
              {[
                { key: "email", label: "Email alerts" },
                { key: "push", label: "Push notifications" },
                { key: "system", label: "System notifications" },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between">
                  <span>{label}</span>
                  <Toggle
                    active={notifications[key as keyof typeof notifications]}
                    onToggle={() => toggleNotification(key as keyof typeof notifications)}
                    label={notifications[key as keyof typeof notifications] ? "On" : "Off"}
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-500">TODO: Persist preferences and connect to real notification channels.</p>
          </div>
        </section>

        {/* Subscription & billing */}
        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-white">Subscription & billing</h2>
            <p className="text-xs text-zinc-500">Review your plan, payment method, and billing history.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-950/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">Current plan: Pro</p>
              <p className="text-xs text-zinc-500">$29/month · billed monthly</p>
            </div>
            <button
              type="button"
              onClick={() => console.log("TODO: open upgrade flow")}
              className="rounded-lg border border-violet-500/50 px-4 py-2 text-sm font-semibold text-violet-200 hover:bg-violet-500/10"
            >
              Upgrade plan
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3">
              <div>
                <p className="font-semibold text-white">Visa ending in 1234</p>
                <p className="text-xs text-zinc-500">Expires 12/2025</p>
              </div>
              <div className="flex gap-3 text-xs font-semibold uppercase tracking-wide text-violet-300">
                <button type="button" onClick={() => console.log("TODO: edit payment")} className="hover:text-white">
                  Edit
                </button>
                <button type="button" onClick={() => console.log("TODO: remove payment")} className="hover:text-white">
                  Remove
                </button>
              </div>
            </div>
            <p className="text-xs text-zinc-500">TODO: Connect to billing provider to manage payment methods.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-zinc-950/60">
            <table className="min-w-full text-sm text-zinc-300">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Plan</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { date: "Jun 1, 2023", plan: "Pro", amount: "$29.00", status: "Paid" },
                  { date: "May 1, 2023", plan: "Pro", amount: "$29.00", status: "Paid" },
                  { date: "Apr 1, 2023", plan: "Pro", amount: "$29.00", status: "Paid" },
                ].map((row) => (
                  <tr key={row.date}>
                    <td className="px-4 py-3">{row.date}</td>
                    <td className="px-4 py-3">{row.plan}</td>
                    <td className="px-4 py-3">{row.amount}</td>
                    <td className="px-4 py-3 text-emerald-300">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Support & feedback */}
        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Support & feedback</h2>
            <p className="text-xs text-zinc-500">Reach out to the team or share ideas for improvement.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Visit help center", action: "open help center" },
              { label: "Contact support", action: "contact support" },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => console.log(`TODO: ${btn.action}`)}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-200 hover:border-violet-500 hover:text-white"
              >
                {btn.label}
              </button>
            ))}
          </div>
          <label className="text-xs text-zinc-400">
            Feedback
            <textarea
              rows={4}
              placeholder="Share your thoughts..."
              className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
            />
          </label>
          <p className="text-xs text-zinc-500">TODO: Send feedback to support inbox once backend endpoint exists.</p>
        </section>
      </div>
    </main>
  );
}
