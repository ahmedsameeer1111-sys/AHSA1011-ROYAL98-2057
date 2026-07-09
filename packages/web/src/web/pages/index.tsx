import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { subjectsData, type Price, type Subject, type Tool } from "../lib/subjects-data";

type Filter = "all" | "free" | "freemium";

function priceMeta(price: Price) {
  if (price === "free") return { label: "مجاني", cls: "bg-emerald-100 text-emerald-700" };
  if (price === "paid") return { label: "مدفوع", cls: "bg-red-100 text-red-600" };
  return { label: "Freemium", cls: "bg-amber-100 text-amber-700" };
}

function ToolCard({ tool, index, onCopy }: { tool: Tool; index: number; onCopy: (t: string) => void }) {
  const [copied, setCopied] = useState(false);
  const meta = priceMeta(tool.price);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tool.prompt);
    } catch {
      // no-op, clipboard may be unavailable
    }
    setCopied(true);
    onCopy(tool.prompt);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      className="mb-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all hover:-translate-x-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
    >
      <div className="mb-1.5 flex items-center justify-between">
        <a
          href={tool.url}
          target="_blank"
          rel="noreferrer"
          className="font-extrabold text-[#1e3a5f] hover:text-[#3b82f6]"
        >
          {tool.name}
        </a>
        <span className={`rounded-md px-2 py-1 text-[10px] font-extrabold tracking-wide ${meta.cls}`}>
          {meta.label}
        </span>
      </div>
      <p className="mb-2.5 text-[13px] leading-relaxed text-slate-500">{tool.desc}</p>
      <div className="relative rounded-xl border-r-4 border-[#3b82f6] bg-slate-50 px-3 py-2.5">
        <div className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-[#3b82f6]">
          💡 جرب هذا الـ Prompt
        </div>
        <div className="mb-2 break-words font-mono text-[12px] leading-relaxed text-slate-700">
          {tool.prompt}
        </div>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={handleCopy}
          className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-[12px] font-bold text-white transition-colors ${
            copied ? "bg-emerald-500" : "bg-[#3b82f6] hover:bg-[#2563eb]"
          }`}
        >
          {copied ? "✓ تم النسخ!" : "📋 نسخ"}
        </motion.button>
      </div>
    </motion.div>
  );
}

function SubjectCard({ subject, index, onSelect }: { subject: Subject; index: number; onSelect: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.045, duration: 0.4 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onSelect}
      className="group relative overflow-hidden rounded-2xl border-2 border-transparent bg-white p-4 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
    >
      <span
        className="absolute inset-x-0 top-0 h-1.5 rounded-t-2xl"
        style={{ backgroundColor: subject.color }}
      />
      <span className="mb-2 block text-4xl">{subject.icon}</span>
      <div className="text-sm font-extrabold text-[#1e3a5f]">{subject.name}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">{subject.nameEn}</div>
    </motion.button>
  );
}

function Index() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedSubject = useMemo(
    () => subjectsData.find((s) => s.key === selectedKey) ?? null,
    [selectedKey],
  );

  const filterTools = (tools: Tool[]) => {
    if (filter === "free") return tools.filter((t) => t.price === "free");
    if (filter === "freemium") return tools.filter((t) => t.price === "free" || t.price === "freemium");
    return tools;
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const step2 = !!selectedSubject;

  return (
    <div className="min-h-screen bg-[#f8fafc]" style={{ fontFamily: "'Tajawal', sans-serif" }}>
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1e3a5f] to-[#2d5a87] px-5 py-8 text-center text-white">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-white/5 blur-2xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[#3b82f6]/20 blur-2xl" />
        <h1 className="relative text-xl font-extrabold sm:text-2xl">🎓 AI Tools للمعلمين</h1>
        <p className="relative mt-1.5 text-[13px] opacity-80">اختر مادتك → شوف أفضل الأدوات والمنصات</p>
        <span className="relative mt-2.5 inline-block rounded-full bg-white/15 px-3.5 py-1 text-[11px] backdrop-blur">
          مسح QR واحد | كل المواد
        </span>
      </div>

      <div className="mx-auto max-w-2xl px-4 pb-10 pt-5">
        {/* Steps */}
        <div className="mb-6 flex justify-center gap-2">
          <div
            className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all ${
              step2
                ? "border-emerald-500 text-emerald-500"
                : "border-[#1e3a5f] bg-[#1e3a5f] text-white shadow-[0_2px_8px_rgba(30,58,95,0.3)]"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white ${
                step2 ? "bg-emerald-500" : "bg-white/25"
              }`}
            >
              1
            </span>
            اختر المادة
          </div>
          <div
            className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all ${
              step2
                ? "border-[#1e3a5f] bg-[#1e3a5f] text-white shadow-[0_2px_8px_rgba(30,58,95,0.3)]"
                : "border-slate-200 bg-white text-slate-400"
            }`}
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white ${
                step2 ? "bg-white/25" : "bg-slate-300"
              }`}
            >
              2
            </span>
            شوف الأدوات
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!step2 ? (
            <motion.div
              key="subjects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Filter chips */}
              <div className="mb-5 flex flex-wrap justify-center gap-2">
                {(
                  [
                    ["all", "الكل"],
                    ["free", "🟢 مجانية"],
                    ["freemium", "🟡 Freemium"],
                  ] as [Filter, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`rounded-full border-2 px-4 py-1.5 text-[13px] font-bold transition-all ${
                      filter === key
                        ? "border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_2px_8px_rgba(59,130,246,0.3)]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-[#3b82f6] hover:text-[#3b82f6]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Subjects grid */}
              <div className="grid grid-cols-2 gap-3">
                {subjectsData.map((subject, i) => (
                  <SubjectCard
                    key={subject.key}
                    subject={subject}
                    index={i}
                    onSelect={() => setSelectedKey(subject.key)}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedKey(null)}
                className="mb-4 inline-flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-500 hover:border-[#3b82f6] hover:text-[#3b82f6]"
              >
                ← العودة للمواد
              </motion.button>

              <div className="mb-2 rounded-2xl bg-white p-4 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <div className="inline-flex items-center gap-2 text-lg font-extrabold text-[#1e3a5f]">
                  <span className="text-3xl">{selectedSubject?.icon}</span>
                  <span>{selectedSubject?.name}</span>
                </div>
              </div>

              <div className="mb-3 mt-5 flex items-center gap-2 px-1 text-[15px] font-extrabold text-[#1e3a5f]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3b82f6]" /> 🤖 أفضل أدوات AI
              </div>
              {filterTools(selectedSubject!.aiTools).length === 0 ? (
                <p className="py-5 text-center text-sm text-slate-400">لا توجد أدوات بهذا التصفية 🔄 جرب "الكل"</p>
              ) : (
                filterTools(selectedSubject!.aiTools).map((tool, i) => (
                  <ToolCard key={tool.name} tool={tool} index={i} onCopy={() => showToast("✅ تم نسخ الـ Prompt! الصقه في ChatGPT")} />
                ))
              )}

              <div className="mb-3 mt-6 flex items-center gap-2 px-1 text-[15px] font-extrabold text-[#1e3a5f]">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> 🌐 أفضل المنصات التعليمية
              </div>
              {filterTools(selectedSubject!.platforms).length === 0 ? (
                <p className="py-5 text-center text-sm text-slate-400">لا توجد أدوات بهذا التصفية 🔄 جرب "الكل"</p>
              ) : (
                filterTools(selectedSubject!.platforms).map((tool, i) => (
                  <ToolCard key={tool.name} tool={tool} index={i} onCopy={() => showToast("✅ تم نسخ الـ Prompt! الصقه في ChatGPT")} />
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 pb-8 text-center text-xs text-slate-400">
        <p className="mb-1.5 text-[13px] font-semibold italic text-[#1e3a5f]">
          "الذكاء الاصطناعي لا يحل محل المعلم — بل يُوسّع ما يستطيع المعلم فعله"
        </p>
        <p>ورشة AI في التعليم 2026</p>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 40, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-50 whitespace-nowrap rounded-xl bg-[#1e3a5f] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(0,0,0,0.2)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Index;
