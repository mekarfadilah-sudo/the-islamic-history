import type { NavSection } from "../data/types";
import { IslamicEmblem } from "./GeometricMark";

interface FooterProps {
  onNavigate: (section: NavSection) => void;
  onOpenAI: (tab: "ask" | "explore") => void;
}

export function Footer({ onNavigate, onOpenAI }: FooterProps) {
  return (
    <footer className="bg-[#101C2B] text-[#F5F0E6] border-t border-[#C5A15A]/30">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 mb-3">
              <IslamicEmblem className="w-7 h-7 text-[#C5A15A]" />
              <p className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] uppercase text-[#FFFFFF]">
                The Islamic History Space
              </p>
            </div>
            <p className="text-xs tracking-[0.14em] text-[#C5A15A] mb-4 uppercase">
              A Digital Islamic History Museum
            </p>
            <p className="text-sm text-[#F5F0E6]/75 leading-relaxed max-w-sm">
              Museum sejarah Islam digital yang memelihara kisah lengkap 25 Rasul
              sekaligus menghadirkan 21 bab kronologis Sirah Nabawiyyah dengan
              pemisahan rujukan yang transparan.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs tracking-[0.1em] text-[#C5A15A] font-medium uppercase mb-3">
              Pilar Koleksi
            </p>
            <button
              type="button"
              onClick={() => onNavigate("prophets")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Kisah 25 Rasul
            </button>
            <button
              type="button"
              onClick={() => onNavigate("sirah")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Sirah Nabawiyyah (21 Bab)
            </button>
            <button
              type="button"
              onClick={() => onNavigate("timeline")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Linimasa Sejarah
            </button>
            <button
              type="button"
              onClick={() => onNavigate("map")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Peta Bersejarah
            </button>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs tracking-[0.1em] text-[#C5A15A] font-medium uppercase mb-3">
              Riset & Dokumentasi
            </p>
            <button
              type="button"
              onClick={() => onOpenAI("explore")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Explore Sirah & Prophets
            </button>
            <button
              type="button"
              onClick={() => onOpenAI("ask")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Tanya Sejarah
            </button>
            <button
              type="button"
              onClick={() => onNavigate("audit")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Audit & Metodologi Kurasi
            </button>
            <button
              type="button"
              onClick={() => onNavigate("saved")}
              className="block text-[#F5F0E6]/80 hover:text-[#C5A15A] transition-colors cursor-pointer"
            >
              Arsip Tersimpan
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F5F0E6]/60">
          <span>The Islamic History Space · A Digital Islamic History Museum</span>
          <span>Standar rujukan Al-Qur'an, hadis sahih, dan literatur tarikh klasik</span>
        </div>
      </div>
    </footer>
  );
}
