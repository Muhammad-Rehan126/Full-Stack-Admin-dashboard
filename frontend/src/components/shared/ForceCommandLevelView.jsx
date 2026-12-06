import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Lock, Unlock, Timer, CheckCircle2 } from "lucide-react";
import { FORCES_DATA, generateLevelQuestionBank } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];
const SESSION_SECONDS = 300; // 5-minute timed session

export default function ForceCommandLevelView({ forceId }) {
  const {
    selectedPost,
    postDetails,
    currentProgress,
    submitLevelSession,
    setActiveRoute,
    cadetName,
  } = usePlatform();

  const f = FORCES_DATA[forceId] || FORCES_DATA.army;

  const [activeLevel, setActiveLevel] = useState(currentProgress.unlockedLevel || 1);
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);
  const [lockNotice, setLockNotice] = useState("");

  useEffect(() => {
    setActiveLevel(currentProgress.unlockedLevel || 1);
  }, [forceId, selectedPost, currentProgress.unlockedLevel]);

  const questionBank = useMemo(
    () => generateLevelQuestionBank(forceId, selectedPost, activeLevel, 320),
    [forceId, selectedPost, activeLevel]
  );

  const filteredQuestions = useMemo(
    () =>
      subjectFilter === "All"
        ? questionBank
        : questionBank.filter((q) => q.subject === subjectFilter),
    [questionBank, subjectFilter]
  );

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PER_PAGE));
  const currentQuestions = filteredQuestions.slice(
    pageIdx * PER_PAGE,
    pageIdx * PER_PAGE + PER_PAGE
  );

  const finalizeSession = useCallback(() => {
    const attemptedIds = Object.keys(selectedAnswers);
    const attemptedCount = attemptedIds.length;

    let correctCount = 0;
    questionBank.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const basis = attemptedCount > 0 ? attemptedCount : 20;
    const scorePct = Math.min(100, Math.round((correctCount / basis) * 100));

    submitLevelSession({
      forceId,
      postTitle: selectedPost,
      level: activeLevel,
      scorePct,
      attempted: attemptedCount,
      totalCount: questionBank.length,
    });
  }, [selectedAnswers, questionBank, submitLevelSession, forceId, selectedPost, activeLevel]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finalizeSession();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [finalizeSession]);

  const handleLevelClick = (lvl) => {
    if (lvl > currentProgress.unlockedLevel) {
      setLockNotice(
        `Security Lock: Level ${lvl} abhi locked hai! Pehle Level ${currentProgress.unlockedLevel} complete aur pass (≥60%) karein.`
      );
      return;
    }
    setLockNotice("");
    setActiveLevel(lvl);
    setPageIdx(0);
    setSelectedAnswers({});
    setSecondsLeft(SESSION_SECONDS);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="space-y-5">
      <div
        className={`rounded-2xl p-6 bg-gradient-to-r ${f.bannerClass} flex flex-wrap items-center justify-between gap-4`}
      >
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
            {f.commandTitle} {cadetName ? `• CADET ${cadetName.toUpperCase()}` : ""}
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
            {selectedPost} — Command Prep Area
          </h2>
          <p className="text-xs opacity-90 mt-1">
            Qualification: {postDetails.qual} • Age: {postDetails.age} • Height: {postDetails.height}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 rounded-xl bg-black/35 border border-white/20 flex items-center gap-1.5 font-mono text-xs font-extrabold">
            <Timer className="w-4 h-4 text-amber-300" />
            <span>
              {mins}:{secs}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveRoute("dashboard")}
            className="px-4 py-2 rounded-xl bg-white text-slate-900 font-extrabold text-xs cursor-pointer"
          >
            Dashboard
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {LEVELS.map((lvl) => {
          const isUnlocked = lvl <= currentProgress.unlockedLevel;
          const isCompleted = currentProgress.completedLevels.includes(lvl);
          const isCurrent = activeLevel === lvl;

          return (
            <button
              key={lvl}
              type="button"
              onClick={() => handleLevelClick(lvl)}
              className={`cmd-surface rounded-xl p-3.5 text-left cursor-pointer ${
                isCurrent ? "ring-2 ring-emerald-500" : ""
              } ${!isUnlocked ? "opacity-65" : ""}`}
            >
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span>Level {lvl}</span>
                {isUnlocked ? (
                  <Unlock className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Lock className="w-4 h-4 text-red-500" />
                )}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                {isCompleted
                  ? `Passed (${currentProgress.scores[lvl]}%)`
                  : isUnlocked
                  ? "Unlocked • 320 MCQs"
                  : "Locked"}
              </div>
            </button>
          );
        })}
      </div>

      {lockNotice && (
        <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs font-bold text-amber-800 dark:text-amber-300">
          {lockNotice}
        </div>
      )}

      <div className="cmd-surface rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {[
              "All",
              "Verbal Intelligence",
              "Non-Verbal Intelligence",
              "Physics",
              "Mathematics",
              "General Knowledge",
              "English",
            ].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubjectFilter(sub);
                  setPageIdx(0);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  subjectFilter === sub ? f.btnClass : "bg-slate-100 dark:bg-white/10"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Total Bank: {questionBank.length} MCQs (Level {activeLevel})
          </span>
        </div>

        <div className="space-y-3">
          {currentQuestions.map((q) => (
            <div
              key={q.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 space-y-2.5"
            >
              <p className="text-xs sm:text-sm font-bold">
                <span className={`${f.accentText} mr-1.5`}>Q{q.number}.</span>
                {q.question}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const chosen = selectedAnswers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`p-2.5 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer transition ${
                        chosen
                          ? "bg-emerald-500/15 border-emerald-500 font-bold"
                          : "bg-white dark:bg-black/25 border-slate-200 dark:border-white/10 hover:border-slate-400"
                      }`}
                    >
                      <span>
                        <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                      </span>
                      {chosen && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pageIdx === 0}
              onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
              className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
            >
              ← Previous 10
            </button>
            <span className="font-bold">
              Page {pageIdx + 1} of {totalPages}
            </span>
            <button
              type="button"
              disabled={pageIdx >= totalPages - 1}
              onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
              className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 font-bold disabled:opacity-40 cursor-pointer"
            >
              Next 10 →
            </button>
          </div>

          <button
            type="button"
            onClick={finalizeSession}
            className={`px-5 py-2.5 rounded-xl font-extrabold cursor-pointer ${f.btnClass}`}
          >
            Finish Level {activeLevel} &amp; View Progress →
          </button>
        </div>
      </div>
    </div>
  );
}