"use client";

import { useRouter } from "next/navigation";

// Full-screen painting of the lambs with a giant "СУДАРТАН" across the bottom.
// `children` is the fixed header, kept inside the hero section like before.
export default function Hero({ children }) {
  const router = useRouter();

  return (
    <section id="home" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#a9cde6]">
      {children}

      <img
        src="/images/hero-sheep.jpg"
        alt="Ногоон нуга дээгүүр үсэрч буй хоёр хурга"
        className="absolute inset-0 w-full h-full object-cover object-[50%_35%]"
      />
      {/* Darker towards the bottom so the white text stays readable */}
      <div className="absolute inset-0 bg-[#0c2235]/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-35% via-[#0c2235]/35 via-60% to-[#0c2235]/80" />

      <div className="absolute inset-x-0 bottom-0 px-5 sm:px-8 lg:px-12 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* Shrinks to the width of the big word, so the small texts line up with its edges */}
        <div className="w-fit max-w-full mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-10 mb-2 sm:mb-0">
          <p className="font-[family-name:var(--font-condensed)] text-[12px] sm:text-[15px] uppercase tracking-[0.22em] text-white/85 order-2 sm:order-1 sm:h-12 sm:flex sm:items-center">
            Хэл бичгийн элсэлтийн шалгалт
          </p>

          <div className="max-w-[440px] order-1 sm:order-2 sm:text-right">
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-white/90">
              Хэл бичгийн элсэлтийн шалгалтад бэлдэх цогц дасгалыг агуулсан Монголын анхны сайт.
            </p>
            <button
              onClick={() => router.push("/test")}
              className="mt-5 sm:ml-auto flex w-fit h-12 items-center gap-2 px-6 rounded-full bg-white hover:bg-[#e0f2fe] text-[#0c2235] text-[14px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Туршилтын дасгал <span aria-hidden>↗</span>
            </button>
          </div>
        </div>

        <h1 className="hero-title font-[family-name:var(--font-condensed)] font-bold uppercase text-white text-center leading-none tracking-[-0.01em] select-none pointer-events-none">
          Судартан
        </h1>
        </div>
      </div>

      <style jsx>{`
        /* Sized so the word spans the full width between the side margins
           (the word is about 4.45× as wide as its font size). */
        .hero-title { font-size: min(calc((100vw - 40px) / 4.45), 34svh); margin: -0.12em 0 -0.04em; }
        @media (min-width: 640px) { .hero-title { font-size: min(calc((100vw - 64px) / 4.45), 34svh); } }
        @media (min-width: 1024px) { .hero-title { font-size: min(calc((100vw - 96px) / 4.45), 34svh); } }
      `}</style>
    </section>
  );
}
