import { Mail, MapPin, Phone } from "lucide-react";
import { CONTAINER, EYEBROW, H2, LEAD, SECTION_OFFSET } from "../styles";

const ROWS = [
  { icon: Mail, text: "info@sudartan.mn", href: "mailto:info@sudartan.mn" },
  { icon: Phone, text: "+976 7000 1234", href: "tel:+97670001234" },
  { icon: MapPin, text: "Сүхбаатар дүүрэг, Улаанбаатар хот" },
];

// text-base on inputs stops iPhones from zooming in when a field is tapped
const INPUT =
  "w-full px-4 py-3.5 text-base rounded-xl border border-[#e5e7eb] bg-[#f8fafc] text-[#1e2a3b] placeholder:text-[#9ca3af] outline-none focus:border-[#0284c7] focus:bg-white transition-colors";

export default function Contact() {
  return (
    <section id="contact" className={`bg-gradient-to-b from-white to-[#f0f9ff] ${SECTION_OFFSET}`}>
      <div className={`${CONTAINER} py-14 sm:py-28 grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start`}>
        <div data-reveal="up">
          <p className={EYEBROW}>Холбоо барих</p>
          <h2 className={`${H2} mt-4`}>Холбоо барих</h2>
          <p className={`${LEAD} mt-6 max-w-md`}>
            Асуулт, санал хүсэлт байвал бидэнтэй чөлөөтэй холбогдоорой. Ажлын өдрүүдэд бид 24 цагийн дотор хариу өгөхийг зорьдог.
          </p>

          <div className="mt-8 space-y-3">
            {ROWS.map(({ icon: Icon, text, href }) => {
              const inner = (
                <>
                  <span className="w-10 h-10 shrink-0 rounded-full bg-[#e0f2fe] text-[#0284c7] flex items-center justify-center">
                    <Icon size={17} strokeWidth={2.2} />
                  </span>
                  <span className="text-[15px] font-bold text-[#1e2a3b] break-all">{text}</span>
                </>
              );
              return href ? (
                <a key={text} href={href} className="flex items-center gap-3 hover:opacity-80">{inner}</a>
              ) : (
                <div key={text} className="flex items-center gap-3">{inner}</div>
              );
            })}
          </div>
        </div>

        <form data-reveal="up" className="rounded-[28px] bg-white border border-[#eef0f3] p-6 sm:p-9 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.3)] space-y-5">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-bold text-[#334155] mb-2">Нэр</label>
            <input id="contact-name" type="text" autoComplete="name" placeholder="Таны нэр" className={INPUT} />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-bold text-[#334155] mb-2">И-мэйл</label>
            <input id="contact-email" type="email" inputMode="email" autoComplete="email" placeholder="tanii@imeil.mn" className={INPUT} />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-[13px] font-bold text-[#334155] mb-2">Зурвас</label>
            <textarea id="contact-message" rows={4} placeholder="Бидэнд юу хэлэхийг хүсэж байна вэ?" className={`${INPUT} resize-none`} />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] text-white text-[15px] font-bold shadow-[0_10px_22px_-10px_rgba(2,132,199,0.8)] transition-colors"
          >
            Илгээх <span aria-hidden>↗</span>
          </button>
        </form>
      </div>
    </section>
  );
}
