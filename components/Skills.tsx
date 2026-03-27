const skillGroups = [
  {
    category: "Product & Strategy",
    icon: "🎯",
    skills: [
      "Product Management",
      "Digital Transformation",
      "Delivery Excellence",
      "Roadmap Planning",
      "Stakeholder Management",
      "Cross-functional Leadership",
    ],
  },
  {
    category: "Compliance & Risk",
    icon: "🛡️",
    skills: [
      "Anti-Money Laundering (AML)",
      "Risk & Compliance Management",
      "FINRA WORM Compliance",
      "Record Retention",
      "Transaction Monitoring",
      "Financial Crimes",
    ],
  },
  {
    category: "Technical",
    icon: "💻",
    skills: [
      "Data Analysis (Tableau, Splunk)",
      "AI Copilot Automation",
      "Angular / TypeScript",
      "ISO 20022",
      "Agile / Scrum",
      "Performance Testing",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
          Skills
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-16">
          What I Bring
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map(({ category, icon, skills }) => (
            <div
              key={category}
              className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/30 transition-colors group"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-slate-100 font-semibold mb-4 group-hover:text-cyan-400 transition-colors">
                {category}
              </h3>
              <ul className="flex flex-col gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-slate-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
