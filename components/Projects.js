export default function Projects() {
  const projects = [
    {
      title: 'AI Threat Detection System',
      desc: 'Detects phishing, DDoS, malware, and SQL injection attacks with 90%+ accuracy.',
      tech: 'Python, ML, React.js, Django, Wireshark',
      link: 'https://drive.google.com/drive/folders/1SnWWiXK0rJPsBVHP0DX93x8n6qdlzJKA?usp=sharing'
    },
    {
      title: 'Path Assist',
      desc: 'Accessible navigation tool using Morse code, serving 200+ individuals.',
      tech: 'JavaScript, React, Django, Python',
      link: ''
    },
    {
      title: 'FPS Game for Hand-Eye Coordination',
      desc: 'Unity-based shooter game to train hand-eye coordination with ARCore support.',
      tech: 'C#, Unity Engine, ARCore',
      link: 'https://drive.google.com/drive/folders/1SnWWiXK0rJPsBVHP0DX93x8n6qdlzJKA?usp=drive_link'
    },
    {
      title: 'AI Emotional Wellness Companion',
      desc: 'AI-driven therapy assistant using NLP and ML to support mental health.',
      tech: 'Angular, Python, Django, NLP, Machine Learning',
      link: ''
    }
  ]

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-teal-300">Projects</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((proj, idx) => (
          <div key={idx} className="p-6 bg-slate-800 rounded-xl border border-slate-700">
            <h3 className="font-semibold text-lg">{proj.title}</h3>
            <p className="text-slate-300 mt-2">{proj.desc}</p>
            <div className="mt-4 text-sm text-slate-400">Tech: {proj.tech}</div>
            {proj.link && (
              <div className="mt-4">
                <a href={proj.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-teal-300 underline">
                  View More</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}