"use client";

import { useState } from "react";
import { STORIES_DATA, Article } from "@/data/storiesData";
import ArticleModal from "./ArticleModal";
import { Newspaper, Clock, ArrowRight, HeartHandshake, Sparkles, BookOpen } from "lucide-react";

export default function StoriesSection() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section id="stories" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Lebih Dari Sekadar Lari: <span className="text-orange-500">Koneksi Emosional</span>
          </h2>
          <p className="text-slate-600 text-base mt-2">
            Simak bagaimana konsep penguasaan wilayah mengubah gaya hidup, motivasi, dan kepuasan fisik pelari di seluruh Indonesia.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORIES_DATA.map((article) => (
            <article
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-slate-700">
                    {article.category}
                  </span>
                </div>

                {/* Article Header */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2 mb-3">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer CTA */}
              <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-orange-600 font-bold text-sm">
                <span className="flex items-center gap-1.5 group-hover:underline">
                  <BookOpen className="w-4 h-4" />
                  Baca Selengkapnya
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
}
