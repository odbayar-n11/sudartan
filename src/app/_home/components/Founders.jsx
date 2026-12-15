import { FOUNDERS } from "../data";
import { CONTAINER, EYEBROW, H2, SECTION_OFFSET } from "../styles";

// Bold frame colours, one per card (repeats if there are more people).
const FRAME_COLORS = ["#4cbf6b", "#f97316", "#f38bb0", "#38bdf8"];

// Small white squares on the frame corners, like a selected object in a design tool.
function Handles() {
  const base = "absolute w-2.5 h-2.5 bg-white border-[1.5px] border-[#111827] z-10";
  return (
    <>
      <span className={`${base} -top-[5px] -left-[5px]`} />
      <span className={`${base} -top-[5px] -right-[5px]`} />
      <span className={`${base} -bottom-[5px] -left-[5px]`} />
      <span className={`${base} -bottom-[5px] -right-[5px]`} />
    </>
  );
}

function Cursor() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4 drop-shadow-sm" aria-hidden>
      <path d="M2 1l12 6.2-5.4 1.4L6.4 14z" fill="#f97316" stroke="#111827" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

export default function Founders() {
  return (
    <section id="founders" className={`bg-[#f8fafc] ${SECTION_OFFSET}`}>
      <div className={`${CONTAINER} py-14 sm:py-28`}>
        <div data-reveal="up" className="text-center">
          <p className={EYEBROW}>Баг</p>
          <h2 className={`${H2} mt-4`}>Үүсгэн байгуулагчид</h2>
        </div>

        <div
          data-reveal="stagger"
          className="mt-10 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8 sm:gap-y-14"
        >
          {FOUNDERS.map((founder, i) => (
            // Every other card sits lower on wide screens, for a staggered line-up.
            <div key={founder.name} className={`group ${i % 2 === 1 ? "mt-8 lg:mt-20" : ""}`}>
              <div
                className="relative aspect-[4/4.4] border-[1.5px] border-[#111827] transition-transform duration-300 group-hover:-rotate-1"
                style={{ background: FRAME_COLORS[i % FRAME_COLORS.length] }}
              >
                <Handles />

                {/* Cut-out photo (outline + shadow are baked into the PNG) */}
                <img
                  src={founder.cutout || founder.photo}
                  alt={founder.latin ? `${founder.name} (${founder.latin})` : founder.name}
                  className="absolute inset-x-1 top-6 bottom-0 w-[calc(100%-0.5rem)] h-[calc(100%-1.5rem)] object-contain object-bottom transition-transform duration-300 origin-bottom group-hover:scale-[1.03]"
                />

                {/* Cursor + name pill */}
                <div className="absolute left-1.5 sm:left-3 bottom-2 sm:bottom-3 z-10 flex items-start gap-0.5 max-w-[calc(100%-0.5rem)]">
                  <Cursor />
                  <span className="mt-2.5 rounded-full bg-[#f97316] border-[1.5px] border-[#111827] px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[12px] font-bold text-white whitespace-nowrap truncate">
                    {founder.name}
                  </span>
                </div>
              </div>

              {/* Caption box under the frame */}
              <div className="mx-2 sm:mx-3 border-[1.5px] border-t-0 border-[#111827] bg-white px-2 sm:px-4 py-2.5 sm:py-3.5 text-center">
                {founder.bio && <p className="text-[13px] leading-relaxed text-[#1e2a3b]">{founder.bio}</p>}
                {founder.latin && (
                  <p className={`text-[11px] sm:text-[13px] font-semibold text-[#64748b] ${founder.bio ? "mt-1.5" : ""}`}>{founder.latin}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
