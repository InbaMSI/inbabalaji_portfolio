import Head from 'next/head'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Head>
        <title>Inbabalaji Yogavel — Portfolio</title>
        <meta name="description" content="Portfolio of Inbabalaji Yogavel - Full-Stack & Game Developer" />
      </Head>
      <main>
        <nav className="max-w-5xl mx-auto p-6 flex items-center justify-between">
          <div className="text-xl font-semibold text-teal-300">My Portfolio</div>
          <div className="space-x-6 hidden md:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </nav>

        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />

        <footer className="border-t border-slate-800 mt-12 py-8">
          <div className="max-w-5xl mx-auto px-6 text-center text-slate-500">
            © {new Date().getFullYear()} Inbabalaji Yogavel — Built with Next.js & TailwindCSS
          </div>
        </footer>
      </main>
    </>
  )
}