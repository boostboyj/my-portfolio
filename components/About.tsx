const highlights = [
  { value: "8+", label: "Years Experience" },
  { value: "150+", label: "AML Scenarios" },
  { value: "200+", label: "Policies Managed" },
  { value: "2", label: "Languages" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-6">
              Bridging Business &amp; Technology
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              I&apos;m a Strategic Product Manager with 8+ years of experience delivering
              complex, cross-functional initiatives across multiple lines of
              business at Charles Schwab. I have a proven track record of leading
              end-to-end project lifecycles, consistently delivering high-impact
              initiatives on time and within budget.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              My work spans Anti-Money Laundering (AML) transaction monitoring,
              firmwide compliance platforms, AI Copilot automation, and developer
              tooling. I translate complex regulatory and business requirements
              into actionable epics and stories that engineering teams can
              deliver.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Outside of work, I volunteer with animal fostering organizations
              and enjoy vibe coding. Fluent in English and Mandarin.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {highlights.map(({ value, label }) => (
              <div
                key={label}
                className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 text-center hover:border-cyan-500/40 transition-colors"
              >
                <div className="text-4xl font-bold text-cyan-400 mb-2">{value}</div>
                <div className="text-slate-400 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
