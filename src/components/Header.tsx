import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavSection } from "../data/types";
import { IslamicEmblem } from "./GeometricMark";

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const PRIMARY_NAV: Array<{ id: NavSection; label: string }> = [
  { id: "home", label: "Beranda" },
  { id: "prophets", label: "25 Rasul" },
  { id: "sirah", label: "Sirah" },
  { id: "timeline", label: "Linimasa" },
  { id: "map", label: "Peta" },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: NavSection) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#063D35]/95 backdrop-blur-md border-b border-[#C5A15A]/30">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Logo Mark + Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect("home")}
          className="inline-flex items-center gap-2.5 text-[#F5F0E6] whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <IslamicEmblem className="w-6 h-6 text-[#C5A15A] transition-transform duration-300 group-hover:rotate-45 shrink-0" />
          <span className="font-serif text-[15px] sm:text-[17px] font-semibold tracking-[0.06em] uppercase text-[#F5F0E6] group-hover:text-[#FFFFFF] transition-colors">
            The Islamic History Space
          </span>
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#C5A15A]"
                    : "text-[#F5F0E6]/85 hover:text-[#FFFFFF]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-[#C5A15A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect("explore")}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-[#C5A15A] text-[#101C2B] hover:bg-[#D5B572] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tanya Sejarah
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5F0E6] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#C5A15A]/25 bg-[#101C2B] px-5 py-4 space-y-1">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`block w-full text-left py-2.5 px-2 text-sm font-medium border-b border-white/10 cursor-pointer ${
                  isActive ? "text-[#C5A15A]" : "text-[#F5F0E6]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect("explore")}
            className="block w-full text-left py-2.5 px-2 text-sm font-medium text-[#C5A15A] border-b border-white/10 cursor-pointer"
          >
            Explore Sirah & Prophets / Tanya Sejarah
          </button>
          <button
            type="button"
            onClick={() => handleSelect("audit")}
            className="block w-full text-left py-2.5 px-2 text-sm text-[#F5F0E6]/75 border-b border-white/10 cursor-pointer"
          >
            Audit & Metodologi Kurasi
          </button>
          <button
            type="button"
            onClick={() => handleSelect("saved")}
            className="block w-full text-left py-2.5 px-2 text-sm text-[#F5F0E6]/75 cursor-pointer"
          >
            Arsip Tersimpan
          </button>
        </div>
      )}
    </header>
  );
}
