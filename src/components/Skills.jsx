const groups = [
  {
    label: 'Backend',
    items: ['Python', 'FastAPI', 'Uvicorn', 'SQLAlchemy', 'Alembic', 'Pydantic', 'REST APIs', 'WebSockets'],
  },
  {
    label: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'React Router', 'JavaScript', 'HTML/CSS'],
  },
  {
    label: 'Bot & Automation',
    items: ['Telegram Bot API', 'Telethon', 'Pyrogram', 'FSM State Machines', 'Scheduled Jobs', 'Email Automation'],
  },
  {
    label: 'Infrastructure & Tools',
    items: ['Linux VPS', 'PM2', 'Git', 'GitHub', 'Docker', 'Alembic Migrations', 'Vercel', 'SQLite / PostgreSQL'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <p className="text-emerald-400 text-sm font-mono tracking-widest uppercase mb-4">Skills</p>
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-12">
          Tech I work with
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {groups.map(g => (
            <div
              key={g.label}
              className="p-6 rounded-2xl border border-white/8"
              style={{ background: 'var(--glass-bg)' }}
            >
              <h3 className="text-xs font-mono text-emerald-400 uppercase tracking-widest mb-4">{g.label}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map(item => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-zinc-300 border border-white/5 hover:border-emerald-500/20 hover:text-emerald-300 transition-colors duration-200"
                  >
                    {item}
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
