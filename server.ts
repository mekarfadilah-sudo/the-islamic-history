import "dotenv/config";
import express, { type Request, type Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "1mb" }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

const SCHOLAR_SYSTEM_INSTRUCTION = `Anda adalah kurator dan peneliti sejarah Islam untuk "The Islamic History Space", sebuah museum sejarah Islam digital berbahasa Indonesia.

PRINSIP UTAMA:
1. Bahasa Indonesia yang jernih, natural, tenang, akademik-populer, mudah dipahami pembaca awam, tidak kaku, tidak ambigu, namun tetap menjaga ketepatan istilah keislaman.
2. Anda adalah pemandu sejarah, BUKAN nabi, BUKAN mufti, dan TIDAK mengeluarkan fatwa hukum pribadi. Arahkan pertanyaan hukum fiqh teknis ke ulama tepercaya.
3. WAJIB memisahkan secara tegas:
   - Sumber langsung Al-Qur'an (cantumkan nama surah & nomor ayat jika Anda yakin; jangan mengarang nomor ayat jika ragu).
   - Riwayat hadis dan literatur sejarah (misalnya Shahih al-Bukhari, Shahih Muslim, Sirah Ibnu Hisyam, Tarikh ath-Thabari, Al-Bidayah wan-Nihayah Ibnu Katsir). Berikan label tingkat verifikasi seperti "Disepakati", "Riwayat Sahih", "Mayoritas Sejarawan", atau "Terdapat Perbedaan Riwayat".
4. Kejujuran kronologis: JANGAN pernah mengarang tanggal, usia, atau detail yang tidak memiliki dasar kuat. Jika terdapat perbedaan pendapat sejarawan (misalnya tentang tahun pasti kejadian pra-Islam atau nabi terdahulu), nyatakan secara jujur dan ringkas.
5. Jelaskan istilah khusus keislaman atau sejarah (seperti hijrah, baiat, umrah qadha, suhuf, ulul azmi, hanif) pada bagian glosarium jika muncul dalam jawaban.
6. Jaga adab dan penghormatan terhadap para Nabi dan Rasul, tanpa menggambar atau mendeskripsikan wajah fisik Nabi Muhammad ﷺ secara spekulatif.`;

interface ChatTurn {
  role: "user" | "assistant";
  text: string;
}

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
});

app.post("/api/ask", async (req: Request, res: Response) => {
  const { question, history = [], contextTitle } = req.body as {
    question?: string;
    history?: ChatTurn[];
    contextTitle?: string;
  };

  if (!question || typeof question !== "string" || question.trim().length < 2) {
    res.status(400).json({ error: "Pertanyaan tidak boleh kosong." });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: "Layanan riset AI belum dikonfigurasi. Pastikan GEMINI_API_KEY tersedia di Pengaturan > Secrets.",
    });
    return;
  }

  const sanitizedHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .filter((h) => h && (h.role === "user" || h.role === "assistant") && typeof h.text === "string")
        .map((h) => `${h.role === "user" ? "Pengunjung" : "Kurator"}: ${h.text.slice(0, 800)}`)
        .join("\n")
    : "";

  const inputPrompt = [
    contextTitle ? `Konteks halaman yang sedang dibaca pengunjung: ${contextTitle}` : "",
    sanitizedHistory ? `Riwayat percakapan singkat:\n${sanitizedHistory}` : "",
    `Pertanyaan terbaru pengunjung:\n${question.trim().slice(0, 1200)}`,
    `Jawablah secara terstruktur dalam format JSON sesuai skema. Pisahkan rujukan Al-Qur'an dan literatur hadis/sejarah.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: inputPrompt,
      system_instruction: SCHOLAR_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            answer: {
              type: "string",
              description: "Penjelasan utama yang jernih, natural, runtut, 2-4 paragraf ringkas.",
            },
            quranReferences: {
              type: "array",
              description: "Daftar rujukan langsung dari Al-Qur'an yang relevan (kosong jika tidak ada).",
              items: {
                type: "object",
                properties: {
                  surah: { type: "string", description: "Nama surah dan nomor ayat, contoh: Al-Baqarah (2): 127" },
                  excerpt: { type: "string", description: "Inti pesan ayat dalam bahasa Indonesia yang ringkas." },
                },
                required: ["surah", "excerpt"],
              },
            },
            hadithAndHistory: {
              type: "array",
              description: "Daftar rujukan hadis, sirah, atau literatur sejarah pendukung.",
              items: {
                type: "object",
                properties: {
                  source: { type: "string", description: "Nama kitab atau riwayat, contoh: Shahih al-Bukhari / Sirah Ibnu Hisyam" },
                  verificationLevel: {
                    type: "string",
                    description: "Contoh: Disepakati, Riwayat Sahih, Mayoritas Sejarawan, atau Terdapat Perbedaan Riwayat",
                  },
                  note: { type: "string", description: "Ringkasan keterangan dari sumber tersebut." },
                },
                required: ["source", "verificationLevel", "note"],
              },
            },
            glossary: {
              type: "array",
              description: "Penjelasan singkat istilah khusus yang muncul di jawaban (opsional, maksimal 3).",
              items: {
                type: "object",
                properties: {
                  term: { type: "string" },
                  definition: { type: "string" },
                },
                required: ["term", "definition"],
              },
            },
            relatedTopics: {
              type: "array",
              description: "3 pertanyaan lanjutan atau topik terkait untuk memperluas eksplorasi.",
              items: { type: "string" },
            },
            historicalNote: {
              type: "string",
              description: "Catatan kehati-hatian metodologis atau perbedaan pendapat sejarawan jika ada.",
            },
          },
          required: ["answer", "quranReferences", "hadithAndHistory", "glossary", "relatedTopics", "historicalNote"],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: "Tidak menerima teks respons dari layanan AI." });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Terjadi gangguan saat memproses pertanyaan.";
    console.error("[/api/ask] Error:", message);
    res.status(500).json({
      error: "Layanan Tanya Sejarah sedang mengalami kendala. Silakan coba kembali beberapa saat lagi.",
      detail: message,
    });
  }
});

app.post("/api/explore", async (req: Request, res: Response) => {
  const { query, focus } = req.body as {
    query?: string;
    focus?: "prophets" | "sirah" | "both";
  };

  if (!query || typeof query !== "string" || query.trim().length < 2) {
    res.status(400).json({ error: "Masukkan tema atau topik yang ingin dieksplorasi." });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: "Layanan Explore AI belum dikonfigurasi. Pastikan GEMINI_API_KEY tersedia di Pengaturan > Secrets.",
    });
    return;
  }

  const focusDesc =
    focus === "prophets"
      ? "Fokuskan pada keterkaitan kisah 25 Rasul."
      : focus === "sirah"
        ? "Fokuskan pada kronologi Sirah Nabawiyyah (21 bab)."
        : "Hubungkan kedua pilar: Kisah 25 Rasul dan Sirah Nabawiyyah Nabi Muhammad ﷺ.";

  try {
    const interaction = await ai.interactions.create({
      model: "gemini-helium",
      input: `Topik eksplorasi pengunjung: "${query.trim().slice(0, 600)}"\n${focusDesc}\nBuat sintesis kuratorial bergaya katalog museum yang menghubungkan peristiwa, hikmah, dan sumbernya.`,
      system_instruction: SCHOLAR_SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            title: { type: "string", description: "Judul kuratorial tematik." },
            overview: { type: "string", description: "Pengantar ringkas 2-3 kalimat." },
            connections: {
              type: "array",
              description: "3-4 keterkaitan antara para nabi atau bab Sirah Nabawiyyah.",
              items: {
                type: "object",
                properties: {
                  figureOrChapter: { type: "string" },
                  pillar: { type: "string", description: "Salah satu: Kisah 25 Rasul atau Sirah Nabawiyyah" },
                  insight: { type: "string" },
                },
                required: ["figureOrChapter", "pillar", "insight"],
              },
            },
            quranBasis: { type: "string", description: "Penjelasan dasar dari Al-Qur'an (dengan nama surah/ayat bila pasti)." },
            historyBasis: { type: "string", description: "Keterangan dari literatur sirah atau tarikh." },
            takeaway: { type: "string", description: "Pelajaran utama yang relevan untuk pembaca masa kini." },
          },
          required: ["title", "overview", "connections", "quranBasis", "historyBasis", "takeaway"],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: "Respons eksplorasi kosong." });
      return;
    }

    res.json(JSON.parse(raw));
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Terjadi gangguan pada layanan eksplorasi.";
    console.error("[/api/explore] Error:", message);
    res.status(500).json({
      error: "Gagal menyusun sintesis tematik. Silakan coba beberapa saat lagi.",
      detail: message,
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build tidak ditemukan.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Islamic History Space server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
