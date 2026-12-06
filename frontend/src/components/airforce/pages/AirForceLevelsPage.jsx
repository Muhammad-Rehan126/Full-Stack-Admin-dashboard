import React, { useState, useMemo } from "react";
import { Lock, Unlock } from "lucide-react";
import { FORCES_DATA, generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];

export default function AirForceLevelsPage() {
  const { selectedPost, postDetails, currentProgress, recordLevelResult, setActiveRoute } = usePlatform();
  const f = FORCES_DATA.airforce;

  const [level, setLevel] = useState(currentProgress.unlockedLevel || 1);
  const [cat, setCat] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const [showTicked, setShowTicked] = useState(true);

  const mcqs = useMemo(
    () => generateLevelMcqs("airforce", selectedPost, level, 320),
    [selectedPost, level]
  );

  const filtered = useMemo(
    () => (cat === "All" ? mcqs : mcqs.filter((q) => q.category === cat)),
    [mcqs, cat]
  );

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice(pageIdx * PER_PAGE, pageIdx * PER_PAGE + PER_PAGE);

  const handleSelectLevel = (lvl) => {
    if (lvl > currentProgress.unlockedLevel) {
      alert(`Level ${lvl} locked hai! Pehle Level ${currentProgress.unlockedLevel} complete aur pass karein.`);
      return;
    }
    setLevel(lvl);
    setPageIdx(0);
  };

  const handleComplete = () => {
    const sample = 20;
    let right = 0;
    for (let i = 0; i < sample; i++) {
      if (picked[mcqs[i].id] === mcqs[i].correctAnswer) right++;
    }
    const pct = Math.round((right / sample) * 100);
    const passed = recordLevelResult("airforce", selectedPost, level, pct);

    alert(
      passed
        ? `Air Force Level ${level} Score: ${pct}% — Pass! Agla level unlock aur progress save ho gayi.`
        : `Air Force Level ${level} Score: ${pct}% — Next level unlock karne ke liye kam az kam 60% zaroori hai.`
    );

    if (passed && level < 5) {
      setLevel(level + 1);
      setPageIdx(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${f.badgeClass}`}>
            {f.name} • {selectedPost}
          </span>
          <h2 className="text-xl font-extrabold mt-2">
            Air Force 5-Level Prep ({mcqs.length} MCQs / Level)
          </h2>
          <p className="text-xs text-slate-400">
            Eligibility: {postDetails.qual} • Age: {postDetails.age} • {postDetails.medical}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveRoute("dashboard")}
          className="px-3.5 py-2 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer"
        >
          Progress Dashboard
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {LEVELS.map((lvl) => {
          const unlocked = lvl <= currentProgress.unlockedLevel;
          const done = currentProgress.completedLevels.includes(lvl);
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => handleSelectLevel(lvl)}
              className={`glass-card rounded-xl p-3.5 text-left cursor-pointer ${
                level === lvl ? "ring-2 ring-amber-300 font-extrabold" : ""
              } ${!unlocked ? "opacity-60" : ""}`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Level {lvl}</span>
                {unlocked ? (
                  <Unlock className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-red-400" />
                )}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                {done ? `Passed (${currentProgress.scores[lvl] || 75}%)` : unlocked ? "Unlocked" : "Locked"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="glass-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {["All", "Verbal", "Non-Verbal", "Physics", "Math", "Chemistry", "English"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCat(c);
                  setPageIdx(0);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  cat === c ? "bg-amber-400 text-slate-950" : "bg-white/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowTicked((s) => !s)}
            className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40 cursor-pointer"
          >
            {showTicked ? "Hide Ticked" : "Show Ticked"}
          </button>
        </div>

        <div className="space-y-2.5">
          {slice.map((q) => (
            <div key={q.id} className="p-3.5 rounded-xl bg-black/30 border border-white/10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold">
                <span className="text-amber-300 mr-1.5">Q{q.number}.</span>
                {q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isTicked = showTicked && idx === q.correctAnswer;
                  const isPicked = picked[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: idx }))}
                      className={`p-2 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer ${
                        isTicked
                          ? "bg-amber-400/20 border-amber-300 text-amber-200 font-bold"
                          : isPicked
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                          : "bg-black/25 border-white/10"
                      }`}
                    >
                      <span>
                        <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                      </span>
                      {isTicked && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold">
                          ✓ Tick
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              {showTicked && (
                <p className="text-[11px] text-amber-300">
                  <strong>Ticked Answer:</strong> {String.fromCharCode(65 + q.correctAnswer)} — {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageIdx === 0}
              onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
              className="px-3 py-1.5 rounded-lg bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
            >
              ← Prev
            </button>
            <span>
              Page {pageIdx + 1} / {totalPages}
            </span>
            <button
              type="button"
              disabled={pageIdx >= totalPages - 1}
              onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
              className="px-3 py-1.5 rounded-lg bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
            >
              Next →
            </button>
          </div>

          <button
            type="button"
            onClick={handleComplete}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold cursor-pointer"
          >
            Complete Level {level} &amp; Unlock Next
          </button>
        </div>
      </div>
    </div>
  );
}