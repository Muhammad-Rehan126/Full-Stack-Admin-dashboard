import React, { useState, useEffect, useMemo } from "react";
import { Timer } from "lucide-react";
import { FORCES_DATA, generateLevelQuestionBank } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function ForceCbtSimulator({ forceId }) {
  const { selectedPost } = usePlatform();
  const f = FORCES_DATA[forceId] || FORCES_DATA.army;

  const questions = useMemo(
    () => generateLevelQuestionBank(forceId, selectedPost, 1, 320).slice(0, 10),
    [forceId, selectedPost]
  );

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secsLeft, setSecsLeft] = useState(600);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted || secsLeft <= 0) return;
    const t = setInterval(() => setSecsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [submitted, secsLeft]);

  const scoreCount = questions.reduce(
    (acc, q, i) => (answers[i] === q.correctAnswer ? acc + 1 : acc),
    0
  );

  return (
    <div className="cmd-surface rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold uppercase text-emerald-600 dark:text-emerald-400">
            {f.name} • {selectedPost}
          </span>
          <h2 className="text-lg font-extrabold">Live CBT Exam Simulator</h2>
        </div>

        <span className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-mono text-xs font-extrabold flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5" />
          {Math.floor(secsLeft / 60)}:{String(secsLeft % 60).padStart(2, "0")}
        </span>
      </div>

      {!submitted ? (
        <div className="space-y-3">
          <p className="text-sm font-bold">
            Q{idx + 1}. {questions[idx]?.question}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {questions[idx]?.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAnswers((a) => ({ ...a, [idx]: i }))}
                className={`p-2.5 rounded-xl text-left text-xs border cursor-pointer ${
                  answers[idx] === i
                    ? "bg-emerald-500/15 border-emerald-500 font-bold"
                    : "bg-slate-50 dark:bg-black/25 border-slate-200 dark:border-white/10"
                }`}
              >
                <strong>{String.fromCharCode(65 + i)}.</strong> {opt}
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-2">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="px-3.5 py-1.5 rounded-lg bg-slate-200 dark:bg-white/10 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>

            {idx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setIdx((i) => i + 1)}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${f.btnClass}`}
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${f.btnClass}`}
              >
                Submit CBT Exam
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30 space-y-2">
          <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
            CBT Result: {scoreCount} / {questions.length} Correct
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Attempted {Object.keys(answers).length} out of {questions.length} CBT questions.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setAnswers({});
              setIdx(0);
              setSecsLeft(600);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-extrabold cursor-pointer ${f.btnClass}`}
          >
            Restart CBT
          </button>
        </div>
      )}
    </div>
  );
}