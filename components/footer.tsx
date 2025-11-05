export default function Footer() {
  return (
    <footer className="border-t border-blue-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-3">
              Swasth-Vision
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Predicting outbreaks before they strike through AI-driven health surveillance.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a href="/dashboard" className="hover:text-blue-600 dark:hover:text-teal-400">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-blue-600 dark:hover:text-teal-400">
                  About
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-blue-600 dark:hover:text-teal-400">
                  Home
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Tech Stack</h4>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Next.js, Tailwind CSS, React Charts & Animations
            </p>
          </div>
        </div>

        <div className="border-t border-blue-200 dark:border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">Technology for Humanity — Powered by NSS & UBA</p>
          <span className="text-slate-600 dark:text-slate-400 text-sm">© 2025 Swasth-Vision</span>
        </div>
      </div>
    </footer>
  )
}
