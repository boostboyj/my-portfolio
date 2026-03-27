export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
          Education
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-12">
          Academic Background
        </h2>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 flex flex-col sm:flex-row gap-6 items-start hover:border-slate-700 transition-colors max-w-2xl">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center text-2xl shrink-0">
            🎓
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100 mb-1">
              Bachelor of Business Administration (B.B.A.)
            </h3>
            <p className="text-cyan-400 font-medium text-sm mb-1">
              Management Information Systems
            </p>
            <p className="text-slate-500 text-sm">Texas A&amp;M University</p>
          </div>
        </div>
      </div>
    </section>
  );
}
