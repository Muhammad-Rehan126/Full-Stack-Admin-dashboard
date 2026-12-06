import React from "react";
import { Award, Layers, Activity, Briefcase } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";
import { VACANCIES_DATA } from "../../../data/forcesData";

const LEVELS = [1, 2, 3, 4, 5];

export default function DashboardPage() {
  const {
    forceConfig,
    selectedPost,
    currentProgress,
    bmi,
    bmiLabel,
    setActiveRoute,
  } = usePlatform();

  return (
    <div className="space-y-6">
      <div className="cmd-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${forceConfig.badgeClass}`}>
            {forceConfig.name} • {selectedPost}
          </span>
          <h2 className="text-2xl font-extrabold mt-2">
            Cadet Progress &amp; Command Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Current Unlocked Level: <strong>Level {currentProgress.unlockedLevel}</strong> • Saved automatically
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveRoute("levels")}
          className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs cursor-pointer"
        >
          Continue Level {currentProgress.unlockedLevel} →
        </button>
      </div>

      {/* 5-LEVEL PROGRESS BREAKDOWN */}
      <div className="cmd-card p-6 space-y-4">
        <h3 className="text-base font-extrabold flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Level-by-Level Progress
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {LEVELS.map((lvl) => {
            const done = currentProgress.completedLevels.includes(lvl);
            const unlocked = lvl <= currentProgress.unlockedLevel;
            const score = currentProgress.scores[lvl];
            return (
              <div
                key={lvl}
                className="p-4 rounded-xl bg-slate-950/85 border border-slate-800 space-y-1"
              >
                <div className="text-xs font-bold text-emerald-400">Level {lvl}</div>
                <div className="text-sm font-extrabold">
                  {done ? "Passed" : unlocked ? "Unlocked" : "Locked"}
                </div>
                <div className="text-xs text-slate-400">
                  Score: {score !== undefined ? `${score}%` : "—"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* QUICK SUMMARY BOXES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => setActiveRoute("levels")}
          className="cmd-card p-5 cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-300" /> MCQ Bank
            </span>
            <span className="feature-arrow text-amber-300">→</span>
          </div>
          <p className="text-xs text-slate-400">320 MCQs per level across all 5 levels.</p>
        </div>

        <div
          onClick={() => setActiveRoute("medical")}
          className="cmd-card p-5 cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-400" /> BMI Status
            </span>
            <span className="feature-arrow text-emerald-400">→</span>
          </div>
          <p className="text-xs text-slate-400">
            BMI: <strong>{bmi}</strong> ({bmiLabel})
          </p>
        </div>

        <div
          onClick={() => setActiveRoute("vacancies")}
          className="cmd-card p-5 cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-sky-400" /> Open Vacancies
            </span>
            <span className="feature-arrow text-sky-400">→</span>
          </div>
          <p className="text-xs text-slate-400">
            {VACANCIES_DATA.length} active batches available.
          </p>
        </div>
      </div>
    </div>
  );
}