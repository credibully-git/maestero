import { useState } from "react";

const FAQS = [
  {
    id: "faq-1",
    question: "How do I update my brand presets?",
    answer: "Head to the Profile page, switch to the Brand tab, and update your tone, logos, and assets.",
  },
  {
    id: "faq-2",
    question: "Can MAESTERO auto-publish to multiple accounts?",
    answer: "Publishing is currently manual. Use Publish to select channels, then schedule or post now.",
  },
  {
    id: "faq-3",
    question: "Where can I see my past drafts?",
    answer: "Browse saved content in the Library page. From there you can reopen drafts in Review.",
  },
  {
    id: "faq-4",
    question: "How do I contact support?",
    answer: "Use the quick actions to contact us or log a ticket. We typically respond within one business day.",
  },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].id);

  const handleAction = (action: string) => {
    console.log(`TODO: ${action}`);
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-zinc-100 lg:px-10 lg:py-10">
      <header className="mb-8 space-y-3">
        <h1 className="text-3xl font-semibold text-white">Support</h1>
        <p className="text-sm text-zinc-400">Get help with MAESTERO and find answers to common questions.</p>
      </header>

      <div className="space-y-6">
        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-white">Quick actions</h2>
          <p className="mt-1 text-xs text-zinc-500">Reach support or explore self-serve resources.</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            {[
              { label: "Help center", action: "open help center" },
              { label: "Contact support", action: "contact support" },
              { label: "Status page", action: "open status page" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleAction(item.action)}
                className="rounded-lg border border-white/10 px-4 py-2 font-semibold text-zinc-200 hover:border-violet-500 hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">TODO: Link these buttons to the actual support destinations.</p>
        </section>

        <section className="rounded-2xl border border-white/5 bg-zinc-900/80 p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-white">Frequently asked questions</h2>
          <p className="mt-1 text-xs text-zinc-500">Tap a question to view the full answer.</p>
          <div className="mt-4 divide-y divide-white/5">
            {FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <article key={faq.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq((prev) => (prev === faq.id ? null : faq.id))}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-white"
                  >
                    <span>{faq.question}</span>
                    <span className="text-xs text-zinc-400">{isOpen ? "Hide" : "Show"}</span>
                  </button>
                  {isOpen && <p className="mt-3 text-sm text-zinc-400">{faq.answer}</p>}
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-zinc-500">TODO: Replace FAQ entries with content from CMS/help center.</p>
        </section>
      </div>
    </main>
  );
}
