export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 md:px-16 pt-24 pb-12 relative overflow-hidden"
    >
      {/* Subtle glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl">
        <p className="text-emerald-400 text-sm font-mono tracking-widest uppercase mb-4">
          Available for remote work &amp; freelance
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-zinc-100 leading-tight mb-6">
          Kay Cristian<br />
          <span className="text-zinc-500">Donald</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed">
          Python Backend &amp; Automation Engineer.{' '}
          <span className="text-zinc-300">
            I build production-grade APIs, full-stack web apps, and real-time systems — deployed and running in the wild.
          </span>
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-lg transition-colors duration-200 text-sm"
          >
            View Projects →
          </a>
          <a
            href="https://github.com/MisterKayCodes"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-300 rounded-lg transition-all duration-200 text-sm backdrop-blur-sm"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-300 rounded-lg transition-all duration-200 text-sm backdrop-blur-sm"
          >
            Hire Me
          </a>
        </div>
      </div>
    </section>
  )
}
