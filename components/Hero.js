export default function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1">
        <h1 className="text-5xl font-bold">Inbabalaji Yogavel</h1>
        <p className="mt-4 text-xl">Full-Stack Developer | Game Developer</p>
        <p className="mt-6 text-slate-300">
          Computer Science postgraduate with strong Web development skills in Java, Spring Boot, Django, and ReactJS.
          Proven ability to develop scalable, secure, and cloud-ready applications. Built AI-based threat detection systems
          and full-stack projects using Docker, Kubernetes, and Azure.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="/resume.pdf" download className="px-5 py-3 bg-teal-400 text-slate-900 rounded-lg font-medium">Download Resume</a>
          <a href="#projects" className="px-5 py-3 border border-slate-600 rounded-lg">View Projects</a>
        </div>
      </div>
      <div className="w-56 h-56 rounded-2xl overflow-hidden ring-4 ring-teal-600">
        <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" />
      </div>
    </section>
  )
}