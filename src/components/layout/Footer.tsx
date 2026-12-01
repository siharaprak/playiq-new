import Link from 'next/link';
import { PLAYIQ_SOCIAL_LINKS } from '@/lib/constants/socials';

export function Footer() {
  return (
    <footer className="w-full mt-auto relative">
      {/* Top neon line */}
      <div className="neon-line" />

      <div style={{ backgroundColor: '#020617' }} className="py-12 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            {/* Brand */}
            <div className="text-center md:text-left">
              <span className="font-display text-xl font-bold tracking-wider">
                <span className="text-[#00c8ff] text-glow-cyan">PLAY</span>
                <span className="text-[#7b4fce] text-glow-magenta">IQ</span>
              </span>
              <p className="mt-2 text-sm text-slate-500 max-w-xs">
                Imagine. Build. Grow. — The future of hands-on STEM learning.
              </p>
            </div>

            {/* Links & Socials */}
            <div className="flex flex-col items-center md:items-end gap-6 border-none w-full md:w-auto">
              {/* Learning Focus SEO links */}
              <div className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-2 text-[0.65rem] xl:text-[0.7rem] uppercase tracking-wider font-mono">
                <span className="text-[#7b4fce] font-bold">Focus:</span>
                <Link href="/stem-learning" className="text-slate-500 hover:text-[#00c8ff] transition-colors">STEM Learning</Link>
                <span className="text-slate-700">|</span>
                <Link href="/safe-screen-time" className="text-slate-500 hover:text-[#00c8ff] transition-colors">Safe Screen Time</Link>
                <span className="text-slate-700">|</span>
                <Link href="/project-based-engineering" className="text-slate-500 hover:text-[#00c8ff] transition-colors">Project Engineering</Link>
                <span className="text-slate-700">|</span>
                <Link href="/homeschool-enrichment" className="text-slate-500 hover:text-[#00c8ff] transition-colors">Homeschool</Link>
                <span className="text-slate-700">|</span>
                <Link href="/future-skills" className="text-slate-500 hover:text-[#00c8ff] transition-colors">Future Skills</Link>
              </div>

              <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-3">
                <Link href="/pricing" className="text-sm text-[#00c8ff] hover:text-white font-medium transition-colors">Pricing</Link>
                <Link href="/how-it-works" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">How It Works</Link>
                <Link href="/parents" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">Parents</Link>
                <Link href="/contact" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">Contact</Link>
                <Link href="/terms" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">Terms</Link>
                <Link href="/privacy" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">Privacy</Link>
                <Link href="/data-protection" className="text-sm text-slate-500 hover:text-[#00c8ff] transition-colors">Data Protection</Link>
              </div>

              {/* Socials */}
              <div className="flex justify-center md:justify-end gap-3 sm:gap-6 pt-2">
                <a
                  href={PLAYIQ_SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#00c8ff] hover:drop-shadow-[0_0_8px_rgba(0,200,255,0.8)] transition-all duration-300 rounded-lg hover:bg-white/5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href={PLAYIQ_SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#7b4fce] hover:drop-shadow-[0_0_8px_rgba(123,79,206,0.8)] transition-all duration-300 rounded-lg hover:bg-white/5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
                <a
                  href={PLAYIQ_SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#00c8ff] hover:drop-shadow-[0_0_8px_rgba(0,200,255,0.8)] transition-all duration-300 rounded-lg hover:bg-white/5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a
                  href={PLAYIQ_SOCIAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-[#7b4fce] hover:drop-shadow-[0_0_8px_rgba(123,79,206,0.8)] transition-all duration-300 rounded-lg hover:bg-white/5"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-6 border-t border-slate-800/50">
            <p className="text-center text-xs text-slate-600">
              &copy; {new Date().getFullYear()} PlayIQ Learning. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
