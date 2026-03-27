const contactItems = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email",
    value: "Jeffmah2013@gmail.com",
    href: "mailto:Jeffmah2013@gmail.com",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Phone",
    value: "(832) 633-7156",
    href: "tel:+18326337156",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: "LinkedIn",
    value: "linkedin.com/in/jeffrey-mah95",
    href: "https://www.linkedin.com/in/jeffrey-mah95",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Location",
    value: "Denver, CO",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-cyan-400 text-sm font-medium tracking-widest uppercase mb-3">
          Contact
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-6">
          Let&apos;s Connect
        </h2>
        <p className="text-slate-400 max-w-xl mb-12 leading-relaxed">
          I&apos;m open to new opportunities and conversations. Whether you have a role
          in mind, a project to discuss, or just want to connect — reach out.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          {contactItems.map(({ icon, label, value, href }) => {
            const inner = (
              <div className="flex items-center gap-4 bg-slate-800/40 border border-slate-700/50 rounded-xl p-5 hover:border-cyan-500/40 hover:bg-slate-800/60 transition-all group">
                <div className="text-slate-500 group-hover:text-cyan-400 transition-colors shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                  <p className="text-slate-300 text-sm font-medium group-hover:text-cyan-400 transition-colors">
                    {value}
                  </p>
                </div>
              </div>
            );
            return href ? (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                {inner}
              </a>
            ) : (
              <div key={label}>{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
