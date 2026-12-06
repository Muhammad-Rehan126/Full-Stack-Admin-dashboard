import React from "react";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";

export default function LevelProgressPage() {
  const {
    latestProgressReport,
    currentProgress,
    setActiveRoute,
    forceConfig,
    selectedPost,
  } = usePlatform();

  const report = latestProgressReport || {
    forceName: forceConfig.name,
    postTitle: selectedPost,
    level: currentProgress.unlockedLevel,
    scorePct: currentProgress.scores[1] || 0,
    attempted: 0,
    totalCount: 320,
    passed: (currentProgress.scores[1] || 0) >= 60,
    unlockedLevel: currentProgress.unlockedLevel,
  };

  return (
    <div className="cmd-surface rounded-2xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {report.forceName} • {report.postTitle}
          </span>
          <h2 className="text-2xl font-extrabold mt-1 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            Level {report.level} Progress &amp; Result
          </h2>
        </div>

        {report.passed ? (
          <span className="px-4 py-1.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-extrabold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> PASSED (≥ 60%)
          </span>
        ) : (
          <span className="px-4 py-1.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 border border-red-500/30 text-xs font-extrabold flex items-center gap-1.5">
            <XCircle className="w-4 h-4" /> NEEDS ≥ 60% TO UNLOCK NEXT
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
          <div className="text-xs text-slate-500 dark:text-slate-400">Session Score</div>
          <div className="text-3xl font-extrabold mt-1">{report.scorePct}%</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
          <div className="text-xs text-slate-500 dark:text-slate-400">MCQs Attempted</div>
          <div className="text-3xl font-extrabold mt-1">
            {report.attempted} / {report.totalCount}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30">
          <div className="text-xs text-slate-500 dark:text-slate-400">Unlocked Level</div>
          <div className="text-3xl font-extrabold mt-1 text-emerald-600 dark:text-emerald-400">
            Level {report.unlockedLevel}
          </div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        {report.passed
          ? `Mubarak! Level ${report.level} pass ho gaya aur Level ${report.unlockedLevel} unlock ho chuka hai. Aapki progress save hai.`
          : `Agla level unlock karne ke liye kam az kam 60% score zaroori hai. Level ${report.level} dubara practice karein.`}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setActiveRoute("levels")}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
        >
          {report.passed && report.unlockedLevel > report.level ? (
            <>
              <span>Continue to Level {report.unlockedLevel}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>Retry Level {report.level}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveRoute("dashboard")}
          className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-white/10 font-bold text-xs cursor-pointer"
        >
          View Full Dashboard
        </button>
      </div>
    </div>
  );
}