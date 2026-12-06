import React from "react";
import { Video, CheckCircle2 } from "lucide-react";
import { GUIDANCE_VIDEO_DATA } from "../../../data/forcesData";

export default function GuidanceShortsPage() {
  return (
    <div className="cmd-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <Video className="w-5 h-5 text-amber-400" /> {GUIDANCE_VIDEO_DATA.title}
        </h2>
        <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-bold">
          {GUIDANCE_VIDEO_DATA.duration}
        </span>
      </div>

      <video
        controls
        src={GUIDANCE_VIDEO_DATA.src}
        className="w-full max-h-[340px] rounded-xl bg-black border border-slate-800"
      >
        Browser video tag support nahi karta.
      </video>

      <ul className="space-y-1.5 text-xs text-slate-300">
        {GUIDANCE_VIDEO_DATA.points.map((pt, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}