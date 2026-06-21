const socialIcons = [
  {
    label: "Instagram",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17.25 6a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z",
  },
  {
    label: "Facebook",
    path: "M14 3h3v3h-3c-.6 0-1 .4-1 1v2h4l-.5 3H13v9h-3v-9H8v-3h2V7c0-2.2 1.8-4 4-4Z",
  },
  {
    label: "YouTube",
    path: "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.1 5 12 5 12 5s-6.1 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.9 19 12 19 12 19s6.1 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5 3-5 3Z",
  },
];

const cols = [
  {
    title: "Services",
    links: ["Ceramic Coating", "Paint Correction", "Interior Detailing", "Hand Wash"],
  },
  {
    title: "Modifications",
    links: ["Performance Tuning", "Stance & Wheels", "Body & Wrap", "Interior Builds"],
  },
  {
    title: "Company",
    links: ["Our Process", "Gallery", "Reviews", "Careers"],
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-ember to-amber font-display text-lg text-ink">
                A
              </span>
              <span className="display text-xl text-white">
                APEX <span className="text-gradient">Detailing</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-smoke">
              Premium auto detailing and performance modifications, built by technicians
              who treat every car like a build sheet worth perfecting.
            </p>
            <div className="mt-5 flex gap-3">
              {socialIcons.map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-smoke transition-colors hover:text-amber"
                  aria-label={icon.label}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white">
                {col.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-smoke transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-smoke sm:flex-row">
          <p>© {new Date().getFullYear()} APEX Detailing & Performance. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
