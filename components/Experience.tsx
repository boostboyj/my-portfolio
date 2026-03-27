const experiences = [
  {
    company: "Charles Schwab & Company, Inc.",
    role: "Senior Manager – IT Product Management",
    period: "February 2020 – March 2026",
    location: "Lone Tree, CO",
    bullets: [
      "Led the firm's Anti-Money Laundering (AML) Transaction Monitoring platform for client accounts, partnering with Financial Crimes Risk Management and Technology teams to define roadmaps, prioritize initiatives, and drive end-to-end delivery.",
      "Leveraged AI Copilot agents to streamline team workflows — automating manual tasks, summarizing meetings, and enhancing AML alert scenario analysis to improve efficiency, accuracy, and investigative throughput.",
      "Spearheaded firmwide initiatives including ISO 20022 wire formatting, client account number expansion, and scenario optimization, improving accuracy and reliability of transaction monitoring alerts.",
      "Facilitated cross-functional governance through core stakeholder forums, ensuring platform changes were evaluated and aligned with downstream partners.",
      "Provided subject matter expertise across ~150 monitoring scenarios generating high-volume alerts, supporting effective surveillance and risk mitigation.",
      "Directed modernization of the firm's Policy and Standards Management repository — a centralized solution supporting 200+ policies with workflows, metadata, annual reviews, and user training.",
      "Developed a uniform Record Retention procedure ensuring compliance with FINRA WORM regulations, standardizing data archival, retrieval processes, and executive reporting.",
    ],
  },
  {
    company: "Charles Schwab & Company, Inc.",
    role: "Analyst – Business Systems & Software Engineer",
    period: "July 2017 – February 2020",
    location: "Austin, TX",
    bullets: [
      "Championed adoption of an Angular UI component framework across development teams — delivering a curated library of branded, accessible, UX-approved components with an automated testing pipeline.",
      "Owned the Change Management ticketing process for production deployments, ensuring compliance with release governance standards.",
      "Monitored telemetry and page load performance for a high-traffic Trade application, conducting scripted load tests (stress, breakpoint, endurance) to inform performance benchmarks for a site performance reference architecture.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
          Experience
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-16">
          Where I&apos;ve Worked
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-slate-800" />

          <div className="flex flex-col gap-16">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-8 md:pl-24">
                {/* Timeline dot */}
                <div className="absolute left-[-4px] md:left-[28px] top-1 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-slate-950" />

                <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-slate-700 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">
                        {exp.role}
                      </h3>
                      <p className="text-cyan-400 font-medium text-sm mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-slate-400 text-sm">{exp.period}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-3">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                        <span className="text-cyan-500 mt-1 shrink-0">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
