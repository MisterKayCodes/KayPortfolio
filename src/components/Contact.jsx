import { useState } from 'react'

const EMAIL = 'kaycris10@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 px-6 md:px-16">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-emerald-400 text-sm font-mono tracking-widest uppercase mb-4">Contact</p>
        <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">
          Let's work together
        </h2>
        <p className="text-zinc-400 leading-relaxed mb-10">
          I'm open to remote backend roles, freelance contracts, and automation projects.
          Whether you need a FastAPI system built from scratch, a Telegram bot, or a full-stack web app — reach out.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${EMAIL}`}
            className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-lg transition-colors duration-200 text-sm"
          >
            Send an Email
          </a>
          <button
            onClick={copyEmail}
            className="px-6 py-3.5 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-300 rounded-lg transition-all duration-200 text-sm cursor-pointer"
          >
            {copied ? 'Copied!' : 'Copy Email'}
          </button>
          <a
            href="https://www.upwork.com/freelancers/~0107033664a209094f"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-300 rounded-lg transition-all duration-200 text-sm"
          >
            Hire me on Upwork
          </a>
          <a
            href="https://github.com/MisterKayCodes"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-white/10 hover:border-emerald-400/40 hover:text-emerald-400 text-zinc-300 rounded-lg transition-all duration-200 text-sm"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
