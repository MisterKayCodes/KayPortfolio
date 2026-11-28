export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-emerald-400 text-sm font-mono tracking-widest uppercase mb-4">About</p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-6 leading-tight">
            I build things that actually ship
          </h2>
          <div className="space-y-4 text-zinc-400 leading-relaxed">
            <p>
              I'm a self-taught Python backend and full-stack engineer who learned by building real production systems — not tutorials. Everything in my portfolio is live, used, and maintained.
            </p>
            <p>
              My background spans FastAPI REST APIs, Telegram bot automation, real-time WebSocket systems, multi-tenant SaaS backends, and React frontends. I care about clean architecture, honest documentation, and code that doesn't break in production at 3am.
            </p>
            <p>
              I'm currently open to remote backend roles and freelance automation projects on Upwork.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Projects shipped', value: '10+' },
            { label: 'Production systems live', value: '5+' },
            { label: 'Languages & Frameworks', value: 'Python, JS, FastAPI, React' },
            { label: 'Available', value: 'Remote · Worldwide' },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="p-5 rounded-xl border border-white/8 backdrop-blur-sm"
              style={{ background: 'var(--glass-bg)' }}
            >
              <p className="text-2xl font-bold text-zinc-100 mb-1">{value}</p>
              <p className="text-xs text-zinc-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
