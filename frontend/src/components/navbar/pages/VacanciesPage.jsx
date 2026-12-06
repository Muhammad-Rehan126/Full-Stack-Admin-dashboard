import React from "react";
import { VACANCIES_LIST } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function VacanciesPage() {
  const { setSelectedForce, setSelectedPost, setActiveRoute } = usePlatform();

  return (
    <div className="space-y-4">
      <div className="cmd-surface rounded-2xl p-5">
        <h2 className="text-xl font-extrabold">Active Forces Vacancies &amp; Direct Prep</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Kisi bhi vacancy ka criteria check karein aur direct us post ki tayyari start karein.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {VACANCIES_LIST.map((v) => (
          <div key={v.id} className="cmd-surface rounded-2xl p-5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-emerald-600 dark:text-emerald-400">{v.forceName}</span>
              <span className="text-red-600 dark:text-red-400">Last Date: {v.lastDate}</span>
            </div>
            <h3 className="text-base font-extrabold">{v.post}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">{v.qual}</p>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Age: {v.age} • Approx Seats: {v.seats}
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedForce(v.force);
                setSelectedPost(v.post);
                setActiveRoute("login");
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs cursor-pointer"
            >
              Apply &amp; Start Prep →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}