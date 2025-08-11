const skills = [
  'Java', 'Python', 'C#', 'React.js', 'Angular', 'Next.js', 'Spring Boot', 'Django', 'Node.js',
  'MySQL', 'PostgreSQL', 'Docker', 'Kubernetes', 'Azure', 'Wireshark', 'Unity', 'Unreal Engine'
]

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-teal-300">Skills</h2>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map(skill => (
          <div key={skill} className="px-4 py-3 bg-slate-800 rounded-lg border border-slate-700">
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}