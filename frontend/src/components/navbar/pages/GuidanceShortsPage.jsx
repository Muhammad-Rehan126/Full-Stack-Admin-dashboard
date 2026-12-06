import React from "react";
import { Video, CheckCircle2 } from "lucide-react";
import { GUIDANCE_SHORT_VIDEO } from "../../../data/forcesData";

export default function GuidanceShortsPage() {
  return (
    <div className="cmd-surface rounded-2xl p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold flex items-center gap-2">
          <Video className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          {GUIDANCE_SHORT_VIDEO.title}
        </h2>
        <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-extrabold">
          {GUIDANCE_SHORT_VIDEO.duration}
        </span>
      </div>

      <video
        controls
        preload="metadata"
        playsInline
        poster="/images/army-scene.svg"
        src={GUIDANCE_SHORT_VIDEO.src}
        className="mx-auto block aspect-[9/16] max-h-[520px] w-full rounded-2xl bg-black object-contain"
      >
        Aapka browser video tag support nahi karta.
      </video>

      <ul className="space-y-2 text-xs sm:text-sm">
        {GUIDANCE_SHORT_VIDEO.tips.map((tip, i) => (
          <li key={i} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}