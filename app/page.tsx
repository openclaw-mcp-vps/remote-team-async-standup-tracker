export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Remote Team Coordination
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Async standups with{' '}
          <span className="text-[#58a6ff]">automatic progress tracking</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Collect daily standup updates via Slack or email. AI parses blockers, dependencies, and velocity trends — so you lead without the meeting overhead.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $12 / mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No meetings required. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {['Slack & Email Collection', 'AI Blocker Detection', 'Velocity Trends', 'Dependency Mapping', 'Daily Digest', 'Team Dashboard'].map((f) => (
            <span key={f} className="px-4 py-2 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-sm text-[#6e7681] mb-6">per month · unlimited team members</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Slack & email standup collection',
              'AI-powered blocker & dependency parsing',
              'Velocity & trend analytics dashboard',
              'Daily digest email for managers',
              'Unlimited team members',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does standup collection work?</h3>
            <p className="text-sm text-[#8b949e]">Team members submit updates via a Slack bot or a simple email reply. No new tools to learn — they respond in the channel or inbox they already use.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">What does the AI actually detect?</h3>
            <p className="text-sm text-[#8b949e]">The AI identifies blockers, cross-team dependencies, and work-in-progress items from free-text updates, then surfaces them in your dashboard and daily digest.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I cancel at any time?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your billing portal with one click. You keep access until the end of your billing period — no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Async Standup Tracker. All rights reserved.
      </footer>
    </main>
  )
}
