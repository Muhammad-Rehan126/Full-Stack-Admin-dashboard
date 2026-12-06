import React, { useState } from "react";
import { Activity } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";

export default function PhysicalMedicalPage() {
  const { heightCm, setHeightCm, weightKg, setWeightKg, bmi, bmiLabel } = usePlatform();
  const [checks, setChecks] = useState({
    vision: true,
    run: true,
    stamina: false,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="cmd-card p-6 space-y-4">
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-400" /> Physical &amp; BMI Lab
        </h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block mb-1">Height (cm)</label>
            <input
              type="number"
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
              className="w-full p-2.5 rounded-xl bg-slate-950/85 border border-slate-700"
            />
          </div>
          <div>
            <label className="block mb-1">Weight (kg)</label>
            <input
              type="number"
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value) || 65)}
              className="w-full p-2.5 rounded-xl bg-slate-950/85 border border-slate-700"
            />
          </div>
        </div>
        <div className="p-4 rounded-xl bg-slate-950/85 border border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-400">BMI Score</div>
            <div className="text-2xl font-extrabold">{bmi}</div>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
            {bmiLabel}
          </span>
        </div>
      </div>

      <div className="cmd-card p-6 space-y-3">
        <h2 className="text-lg font-extrabold">Initial Medical &amp; Physical Checklist</h2>
        {[
          { k: "vision", label: "Medical & Eyesight Standard" },
          { k: "run", label: "1.6 km Running Benchmark" },
          { k: "stamina", label: "Push-ups & Sit-ups Benchmark" },
        ].map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => setChecks((c) => ({ ...c, [item.k]: !c[item.k] }))}
            className="w-full p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 flex items-center justify-between text-xs cursor-pointer"
          >
            <span className="font-semibold">{item.label}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
              {checks[item.k] ? "Ready" : "Practice"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}