const projects = [
  {
    name: 'Mister Trader',
    tagline: 'Full-stack trading journal & analytics platform',
    description:
      'Traders struggle with fragmented data — logging trades on the go while trying to review performance later. Mister Trader bridges that gap with a Telegram bot companion for real-time trade capture (with auto session detection for London/NY/Asian hours), psychology & discipline tracking per trade, and a React dashboard for deep analytics.',
    tags: ['FastAPI', 'React', 'Telegram Bot', 'Tailwind CSS', 'SQLAlchemy', 'Alembic'],
    github: 'https://github.com/MisterKayCodes/Mister_Trader',
    highlight: 'Automatic session detection (London / NY / Asian) with zero manual tagging',
  },
  {
    name: 'Inventory',
    tagline: 'Multi-tenant inventory & serial verification SaaS',
    description:
      'Built to stop inventory leakage and staff fraud in retail businesses. Owners create shops and issue staff accounts. Every sale requires exact serial number verification, preventing fake sales and stock swapping. Features a live owner dashboard for God\'s-eye tracking across all shop branches.',
    tags: ['FastAPI', 'React', 'Vite', 'JWT Auth', 'SQLAlchemy', 'Cloudinary'],
    github: 'https://github.com/MisterKayCodes/Inventory',
    highlight: 'Multi-tenant architecture with role-based access — owner, manager, staff',
  },
  {
    name: 'Buzza',
    tagline: 'Real-time multiplayer trivia & buzzer game',
    description:
      'A low-latency multiplayer trivia game where players join live rooms and buzz in to answer questions. Built to explore WebSocket-driven room state management, server-side timer & race condition handling, and async database I/O that never blocks the event loop.',
    tags: ['FastAPI', 'WebSockets', 'React', 'Vite', 'Async SQLAlchemy', 'aiosqlite'],
    github: 'https://github.com/MisterKayCodes/Buzza',
    highlight: 'Server-side concurrency — buzz-in race conditions resolved on the backend',
  },
  {
    name: 'Mister Logs',
    tagline: 'Personal OS for tasks, finance & daily intelligence',
    description:
      'A full-stack personal command centre managing daily activities, multi-account finance tracking, and plain-text notes. Features a scheduled reminder engine with five daily triggers (morning briefing, finance nudges, evening audit, night scorecard) delivered via email and Telegram.',
    tags: ['FastAPI', 'React', 'Vite', 'Tailwind CSS', 'SQLite', 'Telegram Bot'],
    github: 'https://github.com/MisterKayCodes/Mister_Logs',
    highlight: 'Automated reminder scheduler with 5 daily triggers across email + Telegram',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <p className="text-emerald-400 text-sm font-mono tracking-widest uppercase mb-4">Projects</p>
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-12">
          Things I've built & shipped
        </h2>

        <div className="space-y-6">
          {projects.map((p, i) => (
            <div
              key={p.name}
              className="group p-6 md:p-8 rounded-2xl border border-white/8 hover:border-emerald-500/20 transition-all duration-300"
              style={{ background: 'var(--glass-bg)' }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <span className="text-emerald-400 text-xs font-mono mr-3">0{i + 1}</span>
                  <span className="text-xl font-bold text-zinc-100">{p.name}</span>
                  <p className="text-zinc-500 text-sm mt-1">{p.tagline}</p>
                </div>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-4 py-2 text-xs border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-400 rounded-lg transition-all duration-200"
                >
                  GitHub →
                </a>
              </div>

              <p className="text-zinc-400 leading-relaxed mb-4 text-sm">{p.description}</p>

              <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10 mb-4">
                <span className="text-emerald-400 text-xs font-mono">★ </span>
                <span className="text-zinc-300 text-xs">{p.highlight}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.tags.map(t => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-zinc-400 border border-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
