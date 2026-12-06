import React, { useState } from "react";
import { usePlatform } from "../../../context/PlatformContext";

export default function PhysicalMedicalPage() {
  const { heightCm, setHeightCm, weightKg, setWeightKg, bmi, bmiStatus } = usePlatform();
  const [fitness, setFitness] = useState({
    eyesight: true,
    run1600m: true,
    pushups: false,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="cmd-surface rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-extrabold">Physical &amp; BMI Lab</h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block font-bold mb-1">Height (cm)</label>
            <input
              type="number"
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
              className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value) || 65)}
              className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-100 dark:bg-black/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Calculated BMI</div>
            <div className="text-2xl font-extrabold">{bmi}</div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
            {bmiStatus}
          </span>
        </div>
      </div>

      <div className="cmd-surface rounded-2xl p-6 space-y-3">
        <h2 className="text-lg font-extrabold">Initial Medical &amp; Physical Checklist</h2>
        {[
          { key: "eyesight", label: "Eyesight & Color Vision Standard" },
          { key: "run1600m", label: "1.6 km Running Standard" },
          { key: "pushups", label: "Push-ups, Sit-ups & Chin-ups" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFitness((f) => ({ ...f, [item.key]: !f[item.key] }))}
            className="w-full p-3.5 rounded-xl bg-slate-100 dark:bg-black/30 flex items-center justify-between text-xs font-semibold cursor-pointer"
          >
            <span>{item.label}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold">
              {fitness[item.key] ? "Cleared" : "Practice"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}