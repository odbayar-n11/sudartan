import { CONTAINER } from "../styles";

// Simple footer row under the contact section.
export default function Footer({ onNavClick }) {
  return (
    <footer className="bg-[#f0f9ff] border-t border-[#e0f2fe] pt-6" style={{ paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))" }}>
      <div className={CONTAINER}>
        <div className="flex flex-col-reverse sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[13px] font-semibold text-[#64748b]">
          <p>© {new Date().getFullYear()} Судартан. Бүх эрх хуулиар хамгаалагдсан.</p>
          <div className="flex gap-6">
            <a href="#about" onClick={(e) => onNavClick(e, "#about")} className="py-2 hover:text-[#0284c7] transition-colors">
              Бидний тухай
            </a>
            <a href="#contact" onClick={(e) => onNavClick(e, "#contact")} className="py-2 hover:text-[#0284c7] transition-colors">
              Холбоо барих
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
