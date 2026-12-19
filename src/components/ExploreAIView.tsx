import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Loader2, RotateCcw, Send } from "lucide-react";
import type { AskResponse, ExploreResult } from "../data/types";

interface ExploreAIViewProps {
  initialTab?: "ask" | "explore";
  initialContext?: string | null;
  onClearContext: () => void;
}

interface ConversationItem {
  id: string;
  question: string;
  response: AskResponse;
}

const SUGGESTED_EXPLORE_TOPICS = [
  "Hubungan doa Nabi Ibrahim dengan diutusnya Nabi Muhammad ﷺ",
  "Teladan diplomasi damai: Sulaiman AS, Najasyi, dan Hudaibiyah",
  "Kesabaran dalam ujian: Nabi Ayyub, Nabi Ya'qub, dan Tahun Kesedihan",
  "Peran Masjidil Aqsa dalam kisah para nabi dan Isra Mikraj",
];

const SUGGESTED_QUESTIONS = [
  "Apa perbedaan sumber Al-Qur'an dan riwayat sirah dalam kisah Hijrah ke Madinah?",
  "Mengapa Perjanjian Hudaibiyah disebut kemenangan nyata dalam Al-Qur'an?",
  "Siapa saja lima rasul Ulul Azmi dan apa persamaan ujian mereka?",
  "Apakah tanggal pasti kelahiran Nabi Muhammad ﷺ disepakati sejarawan?",
];

export function ExploreAIView({
  initialTab = "ask",
  initialContext,
  onClearContext,
}: ExploreAIViewProps) {
  const [activeTab, setActiveTab] = useState<"explore" | "ask">(
    initialContext ? "ask" : initialTab
  );

  // State for "Tanya Sejarah" (upgraded from Tanya Nabi AI)
  const [questionInput, setQuestionInput] = useState("");
  const [asking, setAsking] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);
  const [conversations, setConversations] = useState<ConversationItem[]>([]);

  // State for "Explore Sirah & Prophets" (upgraded from Kisah Nabi AI)
  const [exploreQuery, setExploreQuery] = useState("");
  const [exploreFocus, setExploreFocus] = useState<"both" | "prophets" | "sirah">("both");
  const [exploring, setExploring] = useState(false);
  const [exploreError, setExploreError] = useState<string | null>(null);
  const [exploreResult, setExploreResult] = useState<ExploreResult | null>(null);

  useEffect(() => {
    if (!initialContext) {
      setActiveTab(initialTab);
    }
  }, [initialTab, initialContext]);

  useEffect(() => {
    if (initialContext) {
      setActiveTab("ask");
      setQuestionInput(`Jelaskan konteks sejarah, rujukan Al-Qur'an, dan hikmah utama dari ${initialContext}.`);
    }
  }, [initialContext]);

  const handleAsk = async (rawQuestion?: string) => {
    const query = (rawQuestion ?? questionInput).trim();
    if (!query || asking) return;

    setAsking(true);
    setAskError(null);
    setQuestionInput("");

    const history = conversations.flatMap((item) => [
      { role: "user" as const, text: item.question },
      { role: "assistant" as const, text: item.response.answer },
    ]);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: query,
          history,
          contextTitle: initialContext || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memproses pertanyaan.");
      }

      setConversations((prev) => [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          question: query,
          response: data as AskResponse,
        },
        ...prev,
      ]);
      onClearContext();
    } catch (err: unknown) {
      setAskError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan jaringan. Silakan coba kembali."
      );
      setQuestionInput(query);
    } finally {
      setAsking(false);
    }
  };

  const handleExplore = async (rawTopic?: string) => {
    const query = (rawTopic ?? exploreQuery).trim();
    if (!query || exploring) return;

    setExploring(true);
    setExploreError(null);
    if (rawTopic) setExploreQuery(rawTopic);

    try {
      const res = await fetch("/api/explore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, focus: exploreFocus }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyusun sintesis tematik.");
      }
      setExploreResult(data as ExploreResult);
    } catch (err: unknown) {
      setExploreError(
        err instanceof Error
          ? err.message
          : "Terjadi gangguan pada layanan eksplorasi."
      );
    } finally {
      setExploring(false);
    }
  };

  const submitAskForm = (e: FormEvent) => {
    e.preventDefault();
    void handleAsk();
  };

  const submitExploreForm = (e: FormEvent) => {
    e.preventDefault();
    void handleExplore();
  };

  return (
    <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-14 gallery-reveal">
      <div className="max-w-3xl mb-8">
        <p className="text-xs tracking-[0.12em] text-[#9C7B3C] font-medium mb-3">
          Ruang Riset & Dialog Kuratorial
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#101C2B] mb-4">
          Explore Sirah & Prophets
        </h1>
        <p className="text-[15.5px] leading-[1.72] text-[#4A5563]">
          Evolusi resmi dari fitur lama <em>Kisah Nabi AI</em> dan{" "}
          <em>Tanya Nabi AI</em>. Setiap jawaban memisahkan secara tegas rujukan
          langsung Al-Qur'an, literatur hadis/sejarah, glosarium istilah, dan
          catatan kehati-hatian kronologis.
        </p>
      </div>

      {/* Mode Switch Tabs */}
      <div
        role="tablist"
        aria-label="Pilih mode riset sejarah"
        className="flex flex-wrap items-center gap-1.5 border-b border-[#DDD3BE] pb-4 mb-10"
      >
        <button
          type="button"
          onClick={() => setActiveTab("ask")}
          className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === "ask"
              ? "bg-[#063D35] text-[#F5F0E6]"
              : "text-[#4A5563] hover:text-[#101C2B] hover:bg-[#ECE5D6]"
          }`}
        >
          Tanya Sejarah
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("explore")}
          className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            activeTab === "explore"
              ? "bg-[#063D35] text-[#F5F0E6]"
              : "text-[#4A5563] hover:text-[#101C2B] hover:bg-[#ECE5D6]"
          }`}
        >
          Eksplorasi Tematik (Explore Sirah & Prophets)
        </button>
      </div>

      {/* TAB 1: TANYA SEJARAH */}
      {activeTab === "ask" && (
        <div className="space-y-8">
          <form onSubmit={submitAskForm} className="space-y-3">
            {initialContext && (
              <div className="flex items-center justify-between text-xs text-[#9C7B3C]">
                <span>Konteks aktif: {initialContext}</span>
                <button
                  type="button"
                  onClick={onClearContext}
                  className="underline hover:text-[#101C2B] cursor-pointer"
                >
                  Hapus konteks
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder="Ajukan pertanyaan seputar Kisah 25 Rasul atau Sirah Nabawiyyah..."
                aria-label="Pertanyaan sejarah Islam"
                className="flex-1 px-4 py-3 text-sm bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] placeholder:text-[#647080] focus:border-[#063D35] focus:outline-none"
              />
              <button
                type="submit"
                disabled={asking || !questionInput.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#063D35] text-[#F5F0E6] hover:bg-[#042D27] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {asking ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menelusuri...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 stroke-[1.5]" />
                    Kirim Pertanyaan
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#647080]">
              Panduan ini berperan sebagai kurator sejarah—bukan nabi dan tidak
              mengeluarkan fatwa hukum pribadi.
            </p>
          </form>

          {askError && (
            <div className="p-4 border border-[#9A3412]/30 bg-[#FDF5F3] text-sm text-[#9A3412]">
              {askError}
            </div>
          )}

          {conversations.length === 0 && !asking && (
            <div className="pt-4">
              <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-4">
                Contoh Pertanyaan untuk Memulai
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void handleAsk(q)}
                    className="p-4 text-left bg-[#FFFFFF] border border-[#DDD3BE] hover:border-[#063D35] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-sm text-[#101C2B] leading-relaxed">
                      {q}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#647080] shrink-0 mt-0.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {conversations.length > 0 && (
            <div className="space-y-10 pt-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setConversations([])}
                  className="inline-flex items-center gap-1.5 text-xs text-[#647080] hover:text-[#101C2B] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Bersihkan Riwayat Sesi
                </button>
              </div>

              {conversations.map((item) => (
                <article
                  key={item.id}
                  className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 sm:p-8 space-y-6"
                >
                  <div className="pb-4 border-b border-[#ECE5D6]">
                    <p className="text-xs text-[#9C7B3C] mb-1">Pertanyaan Anda</p>
                    <h2 className="font-serif text-2xl font-medium text-[#101C2B]">
                      {item.question}
                    </h2>
                  </div>

                  <div className="text-[15.5px] leading-[1.8] text-[#1E2A3A] whitespace-pre-line max-w-[70ch]">
                    {item.response.answer}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#ECE5D6]">
                    <div>
                      <p className="text-xs tracking-[0.08em] text-[#063D35] font-medium mb-3">
                        Rujukan Al-Qur'an
                      </p>
                      {item.response.quranReferences.length > 0 ? (
                        <ul className="space-y-2.5 text-sm">
                          {item.response.quranReferences.map((qr, i) => (
                            <li key={i}>
                              <span className="font-mono text-xs text-[#063D35] font-medium block">
                                {qr.surah}
                              </span>
                              <span className="text-[#4A5563] text-xs leading-relaxed">
                                {qr.excerpt}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#647080] italic">
                          Tidak ada kutipan ayat langsung yang dirujuk pada ringkasan ini.
                        </p>
                      )}
                    </div>

                    <div>
                      <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-3">
                        Hadis & Literatur Sejarah
                      </p>
                      {item.response.hadithAndHistory.length > 0 ? (
                        <ul className="space-y-2.5 text-sm">
                          {item.response.hadithAndHistory.map((hh, i) => (
                            <li key={i}>
                              <div className="text-xs">
                                <span className="font-medium text-[#101C2B]">
                                  {hh.source}
                                </span>
                                <span className="mx-1.5 text-[#A8A29E]">·</span>
                                <span className="text-[#9C7B3C]">
                                  {hh.verificationLevel}
                                </span>
                              </div>
                              <p className="text-xs text-[#4A5563] leading-relaxed mt-0.5">
                                {hh.note}
                              </p>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#647080] italic">
                          Lihat rujukan primer di atas.
                        </p>
                      )}
                    </div>
                  </div>

                  {item.response.glossary.length > 0 && (
                    <div className="pt-5 border-t border-[#ECE5D6]">
                      <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-2.5">
                        Penjelasan Istilah Khusus
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {item.response.glossary.map((g, i) => (
                          <div key={i}>
                            <p className="text-xs font-semibold text-[#101C2B]">
                              {g.term}
                            </p>
                            <p className="text-xs text-[#4A5563] leading-relaxed">
                              {g.definition}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.response.historicalNote && (
                    <p className="text-xs text-[#4A5563] italic bg-[#ECE5D6]/70 px-4 py-3">
                      Catatan metodologis: {item.response.historicalNote}
                    </p>
                  )}

                  {item.response.relatedTopics.length > 0 && (
                    <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                      <span className="text-[#647080]">Tanya lanjutan:</span>
                      {item.response.relatedTopics.map((topic, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => void handleAsk(topic)}
                          className="text-[#063D35] hover:underline text-left cursor-pointer"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: EXPLORE SIRAH & PROPHETS */}
      {activeTab === "explore" && (
        <div className="space-y-8">
          <form onSubmit={submitExploreForm} className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#647080] mr-1">Fokus pilar:</span>
              {(
                [
                  { id: "both", label: "Gabungkan Keduanya" },
                  { id: "prophets", label: "Fokus 25 Rasul" },
                  { id: "sirah", label: "Fokus Sirah Nabawiyyah" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExploreFocus(opt.id)}
                  className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    exploreFocus === opt.id
                      ? "bg-[#ECE5D6] text-[#101C2B] font-medium border border-[#9C7B3C]/40"
                      : "text-[#4A5563] hover:text-[#101C2B]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={exploreQuery}
                onChange={(e) => setExploreQuery(e.target.value)}
                placeholder="Masukkan tema eksplorasi (misal: kepemimpinan adil, hijrah, kesabaran)..."
                aria-label="Tema eksplorasi tematik"
                className="flex-1 px-4 py-3 text-sm bg-[#FFFFFF] border border-[#DDD3BE] text-[#101C2B] placeholder:text-[#647080] focus:border-[#063D35] focus:outline-none"
              />
              <button
                type="submit"
                disabled={exploring || !exploreQuery.trim()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#101C2B] text-[#F5F0E6] hover:bg-[#063D35] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {exploring ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyusun...
                  </>
                ) : (
                  "Susun Eksplorasi"
                )}
              </button>
            </div>
          </form>

          {exploreError && (
            <div className="p-4 border border-[#9A3412]/30 bg-[#FDF5F3] text-sm text-[#9A3412]">
              {exploreError}
            </div>
          )}

          {!exploreResult && !exploring && (
            <div className="pt-2">
              <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-4">
                Tema Kuratorial Rekomendasi
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SUGGESTED_EXPLORE_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => void handleExplore(topic)}
                    className="p-4 text-left bg-[#FFFFFF] border border-[#DDD3BE] hover:border-[#063D35] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-sm text-[#101C2B] leading-relaxed">
                      {topic}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#647080] shrink-0 mt-0.5" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {exploreResult && (
            <article className="bg-[#FFFFFF] border border-[#DDD3BE] p-6 sm:p-8 space-y-6 gallery-reveal">
              <header className="pb-5 border-b border-[#ECE5D6]">
                <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-2">
                  Sintesis Kuratorial · Explore Sirah & Prophets
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#101C2B] mb-3">
                  {exploreResult.title}
                </h2>
                <p className="text-[15.5px] leading-[1.72] text-[#4A5563] max-w-[68ch]">
                  {exploreResult.overview}
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {exploreResult.connections.map((conn, i) => (
                  <div
                    key={i}
                    className="pb-4 border-b border-[#ECE5D6]"
                  >
                    <p className="text-xs text-[#063D35] font-medium mb-1">
                      {conn.pillar}
                    </p>
                    <h3 className="font-serif text-xl font-medium text-[#101C2B] mb-1.5">
                      {conn.figureOrChapter}
                    </h3>
                    <p className="text-sm text-[#4A5563] leading-relaxed">
                      {conn.insight}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#ECE5D6]">
                <div>
                  <p className="text-xs tracking-[0.08em] text-[#063D35] font-medium mb-1.5">
                    Dasar Al-Qur'an
                  </p>
                  <p className="text-sm text-[#1E2A3A] leading-relaxed">
                    {exploreResult.quranBasis}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.08em] text-[#9C7B3C] font-medium mb-1.5">
                    Literatur Hadis & Sejarah
                  </p>
                  <p className="text-sm text-[#1E2A3A] leading-relaxed">
                    {exploreResult.historyBasis}
                  </p>
                </div>
              </div>

              <div className="bg-[#ECE5D6] px-5 py-4">
                <p className="text-xs text-[#9C7B3C] font-medium mb-1">
                  Hikmah Utama
                </p>
                <p className="font-serif italic text-xl text-[#101C2B] leading-relaxed">
                  “{exploreResult.takeaway}”
                </p>
              </div>
            </article>
          )}
        </div>
      )}
    </section>
  );
}
