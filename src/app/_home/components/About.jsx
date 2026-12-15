import { PASTELS, STATS } from "../data";
import { CONTAINER, EYEBROW, H2, LEAD, SECTION_OFFSET } from "../styles";

export default function About() {
  return (
    <section id="about" className={`bg-white ${SECTION_OFFSET}`}>
      <div className={`${CONTAINER} py-14 sm:py-28 grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center`}>
        <div data-reveal="up">
          <p className={EYEBROW}>Судартан</p>
          <h2 className={`${H2} mt-4`}>Бидний тухай</h2>
          <p className={`${LEAD} mt-6 max-w-lg`}>
            Судартан нь монгол хэлний зөв бичих дүрэм, үгийн сан, үндэсний монгол бичгийг нэг дороос сурах боломжийг олгодог платформ юм. Бид монгол хэлний багш нартай хамтран хэл бичгийн элсэлтийн шалгалтад бэлдэх цогц талбарыг үүсгэлээ.
          </p>
          <p className={`${LEAD} mt-4 max-w-lg`}>
            Цаг ирэх тусам хэл бичгийн шалгалтын оноо буурч, жил бүр 5000-10000 сурагч хэл бичгийн элсэлтийн шалгалтдаа 400-аас доош оноо авч их сургуульд элсэн орох боломжоо алдаж байна. Эдгээр болон бусад хүүхдүүдэд хэл бичгийн элсэлтийн шалгалтандаа бэлдэж сайжрахад нь тусалж, цаашлаад монголын соёлын амин сүнс нь болсон эх хэлийнхээ ач холбогдолыг танин мэдүүлэх нь бидний зорилго билээ.
          </p>
        </div>

        <div data-reveal="stagger" className="grid grid-cols-2 gap-3 sm:gap-4">
          {STATS.map((stat, i) => {
            const c = PASTELS[i % PASTELS.length];
            return (
              <div
                key={stat.label}
                className="rounded-[24px] border p-5 sm:p-7 min-h-[140px] sm:min-h-[170px] flex flex-col justify-end"
                style={{ background: c.bg, borderColor: c.border }}
              >
                <div>
                  <p className="text-[38px] sm:text-[48px] font-extrabold tracking-[-0.05em] leading-none" style={{ color: c.accent }}>
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[14px] font-semibold text-[#334155]">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
