import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";
import { CONTAINER, EYEBROW, H2, LEAD, SECTION_OFFSET } from "../styles";

const ROWS = [
  { icon: Mail, text: "info@sudartan.mn", href: "mailto:info@sudartan.mn" },
  { icon: Phone, text: "+976 7000 1234", href: "tel:+97670001234" },
  { icon: MapPin, text: "Сүхбаатар дүүрэг, Улаанбаатар хот" },
];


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

        <div data-reveal="up">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
