import React, { useState, useEffect, useMemo } from "react";
import { generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function ArmyCbtPage() {
  const { selectedPost } = usePlatform();
  const questions = useMemo(
    () => generateLevelMcqs("army", selectedPost, 1, 320).slice(0, 10),
    [selectedPost]
  );

  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState({});
  const [secs, setSecs] = useState(600);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || secs <= 0) return;
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [done, secs]);

  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">PAK ARMY CBT Simulator ({selectedPost})</h2>
        <span className="px-3 py-1 rounded-lg bg-red-600/25 text-red-300 font-mono text-xs font-bold">
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>

      {!done ? (
        <div className="space-y-3">
          <p className="text-sm font-bold">
            Q{idx + 1}. {questions[idx]?.question}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {questions[idx]?.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAns((a) => ({ ...a, [idx]: i }))}
                className={`p-2.5 rounded-xl text-left text-xs border cursor-pointer ${
                  ans[idx] === i
                    ? "bg-emerald-500/20 border-emerald-400 font-bold"
                    : "bg-black/25 border-white/10"
                }`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="px-3.5 py-1.5 rounded-lg bg-white/10 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              Prev
            </button>
            {idx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setIdx((i) => i + 1)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDone(true)}
                className="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                Submit CBT
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-black/30 border border-emerald-500/35 space-y-2">
          <div className="text-sm font-extrabold text-emerald-400">CBT Completed</div>
          <p className="text-xs text-slate-400">
            Attempted {Object.keys(ans).length} / {questions.length} questions.
          </p>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setAns({});
              setIdx(0);
              setSecs(600);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer"
          >
            Restart
          </button>
        </div>
      )}
    </div>
  );
}