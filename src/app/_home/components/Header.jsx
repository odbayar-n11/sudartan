import Link from "next/link";
import { NAV_ORDER } from "../data";

// White top bar: logo on the left, section links and the two account buttons on the right.
export default function Header({ menuOpen, setMenuOpen, onNavClick }) {
  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#eef0f3] pt-[env(safe-area-inset-top)]">
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
          <a href="#home" onClick={(e) => onNavClick(e, "#home")} className="flex items-center gap-2.5 shrink-0">
            <img src="/images/logo.png" className="w-10 h-10 object-contain" alt="Sudartan Logo" />
            <span className="flex flex-col leading-none">
              <span className="text-[19px] font-extrabold tracking-[-0.03em] text-[#0284c7]">Судартан</span>
              <span className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#94a3b8]">Хэл бичгийн талбар</span>
            </span>
          </a>

          {/* Desktop links + buttons */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-7 text-[14px]">
              {NAV_ORDER.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => onNavClick(e, link.href)}
                  className="font-semibold text-[#334155] hover:text-[#0284c7] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                href="/signin"
                className="px-5 py-2.5 rounded-full border border-[#e5e7eb] text-[14px] font-bold text-[#1e2a3b] hover:border-[#0284c7] hover:text-[#0284c7] transition-colors"
              >
                Нэвтрэх
              </Link>
              <Link
                href="/signup"
                className="px-5 py-2.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-[14px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(2,132,199,0.7)] transition-colors"
              >
                Бүртгүүлэх
              </Link>
            </div>
          </div>

          <button
            aria-label="Цэс"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden w-11 h-11 -mr-1 flex items-center justify-center rounded-full border border-[#e5e7eb] text-xl text-[#1e2a3b]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-[#eef0f3] bg-white px-5 pb-5 pt-2 max-h-[calc(100svh-4rem)] overflow-y-auto">
            {NAV_ORDER.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => onNavClick(e, link.href)}
                className="block py-3.5 border-b border-[#f1f5f9] text-base font-semibold text-[#1e2a3b]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link
                onClick={() => setMenuOpen(false)}
                href="/signin"
                className="py-3 rounded-full border border-[#e5e7eb] text-center font-bold text-[#1e2a3b]"
              >
                Нэвтрэх
              </Link>
              <Link
                onClick={() => setMenuOpen(false)}
                href="/signup"
                className="py-3 rounded-full bg-[#0284c7] text-center font-bold text-white"
              >
                Бүртгүүлэх
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Tap-outside backdrop for the mobile menu */}
      {menuOpen && (
        <button
          aria-label="Цэс хаах"
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
