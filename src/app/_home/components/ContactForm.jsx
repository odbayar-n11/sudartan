"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

// text-base on inputs stops iPhones from zooming in when a field is tapped
const INPUT =
  "w-full px-4 py-3.5 text-base rounded-xl border border-[#e5e7eb] bg-[#f8fafc] text-[#1e2a3b] placeholder:text-[#9ca3af] outline-none focus:border-[#0284c7] focus:bg-white transition-colors";

// Saves the message to the Supabase `contact_messages` table
// (read them in the dashboard: Table Editor → contact_messages).
export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Бүх талбарыг бөглөнө үү.");
      return;
    }

    setStatus("sending");
    setError("");
    const { error: dbError } = await supabase
      .from("contact_messages")
      .insert({ name, email, message });

    if (dbError) {
      setStatus("error");
      setError("Зурвас илгээхэд алдаа гарлаа. Дахин оролдоно уу.");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rounded-[28px] bg-white border border-[#eef0f3] p-6 sm:p-9 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.3)] text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#dcfce7] text-[#16a34a] flex items-center justify-center text-2xl font-bold">✓</div>
        <h3 className="mt-5 text-[20px] font-extrabold text-[#1e2a3b]">Баярлалаа!</h3>
        <p className="mt-2 text-[15px] text-[#64748b]">Таны зурвас хүрлээ. Бид удахгүй хариу өгнө.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[14px] font-bold text-[#0284c7] hover:underline"
        >
          Өөр зурвас илгээх
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] bg-white border border-[#eef0f3] p-6 sm:p-9 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.3)] space-y-5"
    >
      <div>
        <label htmlFor="contact-name" className="block text-[13px] font-bold text-[#334155] mb-2">Нэр</label>
        <input id="contact-name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Таны нэр" className={INPUT} />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-[13px] font-bold text-[#334155] mb-2">И-мэйл</label>
        <input id="contact-email" name="email" type="email" required maxLength={200} inputMode="email" autoComplete="email" placeholder="tanii@imeil.mn" className={INPUT} />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-[13px] font-bold text-[#334155] mb-2">Зурвас</label>
        <textarea id="contact-message" name="message" required maxLength={5000} rows={4} placeholder="Бидэнд юу хэлэхийг хүсэж байна вэ?" className={`${INPUT} resize-none`} />
      </div>
      {status === "error" && (
        <p role="alert" className="text-[14px] font-semibold text-[#dc2626]">{error}</p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0284c7] hover:bg-[#0369a1] disabled:opacity-60 disabled:cursor-wait text-white text-[15px] font-bold shadow-[0_10px_22px_-10px_rgba(2,132,199,0.8)] transition-colors"
      >
        {sending ? "Илгээж байна…" : <>Илгээх <span aria-hidden>↗</span></>}
      </button>
    </form>
  );
}
