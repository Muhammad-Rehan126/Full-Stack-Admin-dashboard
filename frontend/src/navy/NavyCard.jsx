import React from "react";
import { Anchor } from "lucide-react";
import { FORCES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function NavyCard() {
  const { goToForceLogin } = usePlatform();
  const f = FORCES_DATA.navy;

  return (
    <div
      onClick={() => goToForceLogin("navy")}
      className="cmd-card navy-card p-5 flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${f.badgeClass}`}>
            <Anchor className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300">
            {f.posts.length} Main Posts
          </span>
        </div>

        <h3 className={`text-base font-extrabold px-2.5 py-1 rounded-md border inline-block ${f.textBoxClass}`}>
          {f.name}
        </h3>
        <p className={`text-xs mt-2 p-2 rounded-lg border ${f.textBoxClass}`}>
          {f.subtitle}
        </p>

        <div className="mt-3 space-y-1.5 text-xs">
          {f.posts.slice(0, 3).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-1 border-b border-slate-800/70">
              <span>• {p.title}</span>
              <span className="text-sky-400 font-semibold">{p.status}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className={`mt-4 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold cursor-pointer transition ${f.btnClass}`}
      >
        Select PAK NAVY &amp; Login →
      </button>
    </div>
  );
}