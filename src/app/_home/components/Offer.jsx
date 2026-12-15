import { OFFERS, PASTELS } from "../data";
import { CONTAINER, EYEBROW, H2, LEAD, SECTION_OFFSET } from "../styles";

// One sheep picture per service (public/images/sheep/)
const SHEEP_ICONS = {
  pencil: "/images/sheep/icon-green.jpg",
  book: "/images/sheep/icon-teal.jpg",
  quill: "/images/sheep/icon-pink.jpg",
  bubble: "/images/sheep/icon-mint.jpg",
};

export default function Offer() {
  return (
    <section id="offer" className={`bg-[#f8fafc] ${SECTION_OFFSET}`}>
      <div className={`${CONTAINER} py-14 sm:py-28`}>
        <div data-reveal="up" className="text-center max-w-2xl mx-auto">
          <p className={EYEBROW}>Үйлчилгээ</p>
          <h2 className={`${H2} mt-4`}>Бидний үйлчилгээ</h2>
          <p className={`${LEAD} mt-5`}>
            Дөрвөн үндсэн чиглэлээр эх хэлнийхээ мэдлэгийг системтэйгээр дээшлүүлэрэй.
          </p>
        </div>

        <div data-reveal="stagger" className="mt-8 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {OFFERS.map((offer, i) => {
            const c = PASTELS[i % PASTELS.length];
            return (
              <div
                key={offer.title}
                className="group relative rounded-[24px] border p-5 sm:p-7 flex flex-row sm:flex-col gap-4 sm:gap-0 transition-transform duration-300 hover:-translate-y-1"
                style={{ background: c.bg, borderColor: c.border }}
              >
                <span className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-sm overflow-hidden flex items-center justify-center">
                  <img src={SHEEP_ICONS[offer.icon]} alt="" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                </span>
                <div className="flex-1 flex flex-col">
                  <h3 className="sm:mt-6 text-[17px] sm:text-[19px] font-extrabold tracking-[-0.02em] text-[#1e2a3b]">{offer.title}</h3>
                <p className="mt-1.5 sm:mt-2.5 text-[14px] leading-relaxed text-[#6b7280] flex-1">{offer.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
