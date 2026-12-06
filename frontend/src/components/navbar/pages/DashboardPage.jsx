import React from "react";
import { Award, Play } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];

export default function DashboardPage() {
  const {
    forceConfig,
    selectedPost,
    postDetails,
    currentProgress,
    cadetName,
    setActiveRoute,
  } = usePlatform();

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl p-6 bg-gradient-to-r ${forceConfig.bannerClass} flex flex-wrap items-center justify-between gap-4`}>
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
            {forceConfig.commandTitle}
          </div>
          <h2 className="text-2xl font-extrabold mt-1">
            Welcome, {cadetName || "Cadet"} !
          </h2>
          <p className="text-xs opacity-90 mt-1">
            Active Target Post: <strong>{selectedPost}</strong> • Unlocked Level:{" "}
            <strong>Level {currentProgress.unlockedLevel}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveRoute("cbt")}
          className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" /> Start Live CBT Mock Test
        </button>
      </div>

      <div className="cmd-surface rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" /> Eligibility Criteria ({selectedPost})
          </h3>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Seats: {postDetails.seats} • Last Date: {postDetails.lastDate}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
            <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              1. Education Requirement
            </div>
            <p>{postDetails.qual}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
            <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              2. Age Limit
            </div>
            <p>{postDetails.age}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
            <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              3. Height &amp; Physical Standard
            </div>
            <p>{postDetails.height}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
            <div className="font-extrabold uppercase text-slate-500 dark:text-slate-400 mb-1">
              4. Selection Stages
            </div>
            <p>{postDetails.stages}</p>
          </div>
        </div>
      </div>

      <div className="cmd-surface rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold">5-Level Saved Progress</h3>
          <button
            type="button"
            onClick={() => setActiveRoute("levels")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${forceConfig.btnClass}`}
          >
            Continue Level {currentProgress.unlockedLevel} →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {LEVELS.map((lvl) => {
            const unlocked = lvl <= currentProgress.unlockedLevel;
            const passed = currentProgress.completedLevels.includes(lvl);
            return (
              <div key={lvl} className="p-3.5 rounded-xl bg-slate-100 dark:bg-black/30">
                <div className="text-xs font-extrabold">Level {lvl}</div>
                <div className="text-xs font-bold mt-1 text-emerald-600 dark:text-emerald-400">
                  {passed ? "Completed" : unlocked ? "Unlocked" : "Locked"}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Score: {currentProgress.scores[lvl] !== undefined ? `${currentProgress.scores[lvl]}%` : "—"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}