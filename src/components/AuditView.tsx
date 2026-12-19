import { ArrowRight, BookmarkX } from "lucide-react";
import {
  AUDIT_CHECKLIST_ITEMS,
  FEATURE_RENAME_AUDIT,
  VERIFICATION_LEGEND,
} from "../data/audit";
import { PROPHETS_DATA } from "../data/prophets";
import { SIRAH_CHAPTERS } from "../data/sirah";

interface AuditViewProps {
  mode: "audit" | "saved";
  savedIds: string[];
  readSirahIds: string[];
  onToggleSave: (key: string) => void;
  onResetProgress: () => void;
  onOpenProphet: (id: string) => void;
  onOpenSirah: (id: string) => void;
}

export function AuditView({
  mode,
  savedIds,
  readSirahIds,
  onToggleSave,
  onResetProgress,
  onOpenProphet,
  onOpenSirah,
}: AuditViewProps) {
  if (mode === "saved") {
    const savedProphets = PROPHETS_DATA.filter((p) =>
      savedIds.includes(`prophet:${p.id}`)
    );
    const savedSirah = SIRAH_CHAPTERS.filter((c) =>
      savedIds.includes(`sirah:${c.id}`)
    );

    return (
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DDD3BE]">
          <div>
            <p className="text-xs tracking-[0.12em] text-[#9C7B3C] font-medium mb-3">
              Arsip Pribadi · Tersimpan di Perangkat Ini
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B]">
              Arsip & Jejak Baca
            </h1>
          </div>
          <div className="text-xs text-[#4A5563] flex items-center gap-4">
            <span className="font-mono tabular-nums">
              Sirah dibaca: {readSirahIds.length}/21
            </span>
            {readSirahIds.length > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="underline hover:text-[#101C2B] cursor-pointer"
              >
                Reset Progres
              </button>
            )}
          </div>
        </div>

        {savedProphets.length === 0 && savedSirah.length === 0 ? (
          <div className="py-16 text-center mt-8 border border-[#DDD3BE] bg-[#FFFFFF]">
            <p className="font-serif text-2xl text-[#101C2B] mb-2">
              Belum ada kisah atau bab tersimpan
            </p>
            <p className="text-sm text-[#4A5563] max-w-md mx-auto">
              Tekan ikon penanda buku pada daftar 25 Rasul atau 21 Bab Sirah
              Nabawiyyah untuk menyimpannya di arsip baca pribadi Anda.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#101C2B] pb-3 border-b border-[#DDD3BE] mb-4">
                Rasul Tersimpan ({savedProphets.length})
              </h2>
              {savedProphets.length === 0 ? (
                <p className="text-sm text-[#647080]">Belum ada rasul tersimpan.</p>
              ) : (
                <ul className="divide-y divide-[#ECE5D6]">
                  {savedProphets.map((p) => (
                    <li
                      key={p.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenProphet(p.id)}
                        className="text-left group flex-1 cursor-pointer"
                      >
                        <p className="font-serif text-xl text-[#101C2B] group-hover:text-[#063D35]">
                          {p.order}. {p.name}
                        </p>
                        <p className="text-xs text-[#647080]">{p.eraGroup}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(`prophet:${p.id}`)}
                        aria-label={`Hapus ${p.name}`}
                        className="text-[#647080] hover:text-[#9A3412] cursor-pointer"
                      >
                        <BookmarkX className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <h2 className="font-serif text-2xl font-medium text-[#101C2B] pb-3 border-b border-[#DDD3BE] mb-4">
                Bab Sirah Tersimpan ({savedSirah.length})
              </h2>
              {savedSirah.length === 0 ? (
                <p className="text-sm text-[#647080]">Belum ada bab Sirah tersimpan.</p>
              ) : (
                <ul className="divide-y divide-[#ECE5D6]">
                  {savedSirah.map((c) => (
                    <li
                      key={c.id}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenSirah(c.id)}
                        className="text-left group flex-1 cursor-pointer"
                      >
                        <p className="font-serif text-xl text-[#101C2B] group-hover:text-[#063D35]">
                          {String(c.chapterNumber).padStart(2, "0")}. {c.title}
                        </p>
                        <p className="text-xs text-[#647080]">{c.chronology}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(`sirah:${c.id}`)}
                        aria-label={`Hapus ${c.title}`}
                        className="text-[#647080] hover:text-[#9A3412] cursor-pointer"
                      >
                        <BookmarkX className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
      <div className="max-w-3xl mb-12">
        <p className="text-xs tracking-[0.12em] text-[#9C7B3C] font-medium mb-3">
          Transparansi Kurasi & Perencanaan Pengembangan
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          Audit, Pemetaan Fitur & Metodologi
        </h1>
        <p className="text-[15.5px] leading-[1.72] text-[#4A5563]">
          Dokumentasi terstruktur mengenai transformasi identitas dari fitur
          lama ke <strong>The Islamic History Space</strong>, standar pemisahan
          sumber Al-Qur'an dan literatur sejarah, serta kehati-hatian
          kronologis.
        </p>
      </div>

      {/* Feature Rename Mapping Table */}
      <section className="mb-14">
        <h2 className="font-serif text-3xl font-medium text-[#101C2B] mb-6">
          01. Pemetaan Perubahan Identitas & Nama Fitur
        </h2>
        <div className="overflow-x-auto border-y border-[#DDD3BE]">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[#DDD3BE] text-xs text-[#647080]">
                <th className="py-3.5 pr-4 font-medium">Area Platform</th>
                <th className="py-3.5 px-4 font-medium">Identitas Lama</th>
                <th className="py-3.5 px-4 font-medium">Identitas Baru</th>
                <th className="py-3.5 pl-4 font-medium">Alasan Kuratorial</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE5D6] text-sm">
              {FEATURE_RENAME_AUDIT.map((row) => (
                <tr key={row.area} className="align-top">
                  <td className="py-4 pr-4 font-medium text-[#101C2B] w-48">
                    {row.area}
                  </td>
                  <td className="py-4 px-4 text-[#647080] w-44">
                    {row.legacyState}
                  </td>
                  <td className="py-4 px-4 text-[#063D35] font-medium w-52">
                    <span className="inline-flex items-center gap-1.5">
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      {row.newState}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-[#4A5563] leading-relaxed">
                    {row.rationale}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Audit Checklist */}
      <section className="mb-14">
        <h2 className="font-serif text-3xl font-medium text-[#101C2B] mb-6">
          02. Cakupan Evaluasi & Pengembangan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          {AUDIT_CHECKLIST_ITEMS.map((item) => (
            <div key={item.domain} className="pb-5 border-b border-[#DDD3BE]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                <h3 className="font-serif text-xl font-medium text-[#101C2B]">
                  {item.domain}
                </h3>
                <span className="text-xs text-[#9C7B3C] font-medium">
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-[#4A5563] leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verification Legend */}
      <section className="bg-[#ECE5D6] border border-[#DDD3BE] p-6 sm:p-8">
        <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#101C2B] mb-5">
          03. Standar Label Status Verifikasi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VERIFICATION_LEGEND.map((v) => (
            <div key={v.label}>
              <p className="text-sm font-semibold text-[#063D35] mb-1.5">
                {v.label}
              </p>
              <p className="text-xs text-[#4A5563] leading-relaxed">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
