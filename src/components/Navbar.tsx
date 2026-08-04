"use client";

import { useState, useEffect, useRef } from "react";
import ToreLogo from "./ToreLogo";
import { ChevronDown, Menu, X, ChevronRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Main direct navigation links (clean, no inline icons clutter)
  const primaryLinks = [
    { name: "Beranda", href: "/" },
    { name: "Pre-Register", href: "/pre-register", badge: "Season 5" },
    { name: "Komunitas", href: "/komunitas" },
    { name: "Leaderboard", href: "/#leaderboard" },
  ];

  // Grouped dropdown navigation links
  const dropdownLinks = [
    { name: "Update Rilis", href: "/#updates", desc: "Catatan versi & fitur terbaru" },
    { name: "Membership", href: "/#membership", desc: "Tier akun & benefit eksklusif" },
    { name: "Stories Pelari", href: "/#stories", desc: "Kisah inspiratif runner TORE" },
    { name: "Pertanyaan (FAQ)", href: "/#faq", desc: "Jawaban pertanyaan populer" },
    { name: "Kontak Bisnis", href: "/#contact", desc: "Hubungi tim kemitraan kami" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3"
          : "bg-white/90 backdrop-blur-sm border-b border-slate-100 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="/" className="group flex items-center">
            <ToreLogo />
          </a>

          {/* Desktop Classified Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-orange-600 hover:bg-orange-50/80 transition-all"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="px-1.5 py-0.5 rounded-md bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}

            {/* "Lainnya / Eksplor" Classified Dropdown Menu */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  dropdownOpen
                    ? "text-orange-600 bg-orange-50"
                    : "text-slate-700 hover:text-orange-600 hover:bg-orange-50/80"
                }`}
              >
                <span>Eksplor Info</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180 text-orange-600" : "text-slate-400"
                  }`}
                />
              </button>

              {/* Dropdown Menu Panel */}
              {dropdownOpen && (
                <div className="absolute top-full right-0 lg:left-0 lg:right-auto mt-1 w-64 bg-white border border-slate-200/90 rounded-2xl shadow-xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                    Informasi & Layanan
                  </div>
                  {dropdownLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="block px-3 py-2 rounded-xl hover:bg-orange-50/80 group transition-all"
                    >
                      <div className="text-xs font-bold text-slate-800 group-hover:text-orange-600 transition-colors">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-slate-400 group-hover:text-slate-500">
                        {item.desc}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Desktop CTA Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="/#strong-cta"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-500/20 transition-all active:scale-95"
            >
              <span>Download App</span>
              <ChevronRight className="w-4 h-4 opacity-80" />
            </a>
          </div>

          {/* Mobile Drawer Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Menu Utama
            </div>
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-800 font-bold text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="px-2 py-0.5 rounded-md bg-orange-500 text-white text-[10px] font-black uppercase">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-1">
            <div className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Info & Fitur
            </div>
            {dropdownLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-slate-700 text-xs font-semibold hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100">
            <a
              href="/#strong-cta"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-500 text-white font-bold text-sm shadow-md shadow-orange-500/20"
            >
              <span>Download Aplikasi TORE</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
