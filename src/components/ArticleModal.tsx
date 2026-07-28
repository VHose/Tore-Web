"use client";

import { Article } from "@/data/storiesData";
import { X, Clock, Calendar, User, Share2, Sparkles, Download, ArrowRight } from "lucide-react";

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export default function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/70 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col border border-slate-200">
        
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-slate-100">
          <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            {article.category}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: article.title, url: window.location.href });
                } else {
                  alert("Link artikel disalin!");
                }
              }}
              className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
              title="Bagikan Artikel"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              aria-label="Tutup Artikel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Article Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
          
          {/* Title & Metadata */}
          <div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-lg text-slate-600 font-medium mb-6">
              {article.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-1.5 font-semibold text-slate-700">
                <User className="w-4 h-4 text-orange-500" />
                <span>{article.author}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>{article.date}</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>

          {/* Highlight Quote */}
          <div className="p-6 rounded-2xl bg-orange-50 border-l-4 border-orange-500 text-slate-900 font-bold text-lg sm:text-xl italic leading-relaxed my-6">
            &ldquo;{article.quote}&rdquo;
          </div>

          {/* Article Text Paragraphs */}
          <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed font-normal">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Bottom Article CTA Card */}
          <div className="mt-10 p-8 rounded-3xl bg-orange-500 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-black mb-1">
                Siap Merasakan Sensasi Memiliki Wilayah Sendiri?
              </h3>
              <p className="text-orange-100 text-sm">
                Unduh TORE sekarang dan ubah setiap rute larimu menjadi arena perebutan wilayah yang seru.
              </p>
            </div>
            <a
              href="#strong-cta"
              onClick={onClose}
              className="px-6 py-3.5 rounded-2xl bg-white text-slate-950 font-extrabold text-sm hover:bg-slate-100 transition-all shadow-md shrink-0 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Mulai Lari Sekarang</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
