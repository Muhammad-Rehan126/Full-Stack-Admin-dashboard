import React from "react";
import { Shield } from "lucide-react";
import { FORCES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function ArmyCard() {
  const { openForceLogin } = usePlatform();
  const f = FORCES_DATA.army;

  return (
    <div
      onClick={() => openForceLogin("army")}
      className="cmd-surface force-card-army rounded-2xl p-5 flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
            <Shield className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
            {f.posts.length} Live Posts
          </span>
        </div>

        <h3 className="text-lg font-extrabold">{f.name}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{f.subtitle}</p>

        <div className="mt-4 space-y-1.5 text-xs">
          {f.posts.slice(0, 2).map((p) => (
            <div
              key={p.id}
              className="flex items-center justify-between py-1.5 border-b border-slate-200/80 dark:border-white/10"
            >
              <span className="font-medium">• {p.title}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{p.status}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="mt-5 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer transition"
      >
        Select PAK ARMY &amp; Login →
      </button>
    </div>
  );
}