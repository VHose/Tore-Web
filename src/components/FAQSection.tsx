"use client";

import { useState } from "react";
import { FAQ_DATA } from "@/data/faqData";
import { HelpCircle, ChevronDown, Sparkles, ShieldCheck } from "lucide-react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan yang Sering <span className="text-emerald-600">Diajukan (FAQ)</span>
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Temukan jawaban langsung seputar akurasi GPS, aturan klaim wilayah, reset season 3 bulanan, hingga integrasi perangkat lari.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-slate-50 border-orange-300 shadow-md"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-slate-900 text-lg sm:text-xl"
                >
                  <span className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded bg-orange-100 text-orange-600 text-xs font-extrabold uppercase">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-orange-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-slate-600 text-base leading-relaxed border-t border-slate-200/50 mt-1">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Help Contact Banner */}
        <div className="mt-12 text-center bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <p className="text-sm text-slate-600">
            Punya pertanyaan khusus yang belum terjawab?{" "}
            <a href="#contact" className="text-orange-600 font-bold hover:underline">
              Hubungi tim layanan bantuan kami di sini &rarr;
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
