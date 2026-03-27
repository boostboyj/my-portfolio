export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Jeffrey Min Hao Mah. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="mailto:Jeffmah2013@gmail.com" className="hover:text-cyan-400 transition-colors">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/jeffrey-mah95"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
