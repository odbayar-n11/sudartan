"use client";

import { FAQS } from "../data";
import { CONTAINER, EYEBROW, H2, LEAD, SECTION_OFFSET } from "../styles";

const scrollToContact = (e) => {
  e.preventDefault();
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

// Q&A shown as a chat: questions on the right (blue), Судартан's answers on the left.
// All messages are in the page HTML (good for search engines); they pop in one by one on scroll.
export default function Faq() {
  // Each question/answer becomes two messages; --i staggers their entrance.
  const messages = FAQS.flatMap((item, idx) => [
    { from: "user", text: item.q, key: `q${idx}` },
    { from: "bot", text: item.a, key: `a${idx}` },
  ]);

  return (
    <section id="faq" className={`bg-white ${SECTION_OFFSET}`}>
      <div className={`${CONTAINER} py-14 sm:py-24 grid lg:grid-cols-[0.5fr_1.5fr] gap-8 lg:gap-24 items-center`}>
        <div data-reveal="up">
          <p className={EYEBROW}>Асуулт</p>
          <h2 className={`${H2} mt-4`}>Асуулт & хариулт</h2>
          <p className={`${LEAD} mt-5 max-w-sm`}>Хамгийн их асуудаг асуултууд. Өөр асуулт байвал бидэнд бичээрэй.</p>
        </div>

        <div data-reveal="up" className="rounded-[28px] border border-[#e5e7eb] bg-white shadow-[0_20px_60px_-25px_rgba(15,23,42,0.25)] overflow-hidden">
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-3 border-b border-[#eef0f3]">
            <div className="relative">
              <img src="/images/logo.png" alt="" className="w-9 h-9 rounded-full bg-[#e0f2fe] object-contain p-1" />
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22c55e] border-2 border-white" />
            </div>
            <div>
              <p className="text-[15px] font-bold text-[#1e2a3b] leading-tight">Судартан</p>
              <p className="text-[12px] font-semibold text-[#22c55e]">Онлайн</p>
            </div>
          </div>

          {/* Messages */}
          <div data-reveal="chat" className="flex flex-col gap-2 px-4 sm:px-6 py-4 bg-[#f8fafc]">
            {messages.map((m, i) =>
              m.from === "user" ? (
                <div key={m.key} style={{ "--i": i }} className="chat-msg self-end max-w-[85%]">
                  <p className="rounded-[20px] rounded-br-md bg-[#0284c7] text-white px-4 py-2 text-[14px] sm:text-[15px] font-semibold leading-snug">
                    {m.text}
                  </p>
                </div>
              ) : (
                <div key={m.key} style={{ "--i": i }} className="chat-msg self-start flex items-end gap-2 max-w-[90%] sm:max-w-[80%]">
                  <img src="/images/logo.png" alt="" className="shrink-0 w-7 h-7 rounded-full bg-white border border-[#e5e7eb] object-contain p-0.5" />
                  <p className="rounded-[20px] rounded-bl-md bg-white border border-[#e5e7eb] text-[#1e2a3b] px-4 py-2 text-[14px] sm:text-[15px] leading-snug">
                    {m.text}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Input bar: leads to the contact form */}
          <a
            href="#contact"
            onClick={scrollToContact}
            className="flex items-center gap-3 px-4 sm:px-5 py-2.5 border-t border-[#eef0f3] group"
          >
            <span className="flex-1 rounded-full bg-[#f1f5f9] px-4 py-2 text-[14px] text-[#94a3b8] group-hover:bg-[#e0f2fe] transition-colors">
              Өөр асуулт байна уу? Бидэнд бичээрэй…
            </span>
            <span className="shrink-0 w-9 h-9 rounded-full bg-[#0284c7] group-hover:bg-[#0369a1] text-white flex items-center justify-center transition-colors" aria-hidden>
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
