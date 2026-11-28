import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Navbar from './components/Navbar'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-zinc-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="text-center py-8 text-zinc-600 text-sm border-t border-white/5">
        © {new Date().getFullYear()} Kay Cristian Donald · Built with React & Vite
      </footer>
    </div>
  )
}
