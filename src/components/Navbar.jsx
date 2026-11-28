export default function Navbar() {
  const links = ['About', 'Projects', 'Skills', 'Contact']

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-4 backdrop-blur-md border-b border-white/5 bg-[#0a0a0f]/80">
      <span className="font-semibold text-zinc-100 tracking-tight">
        Kay<span className="text-emerald-400">.</span>dev
      </span>
      <ul className="flex gap-6 text-sm text-zinc-400">
        {links.map(l => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              className="hover:text-emerald-400 transition-colors duration-200"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
