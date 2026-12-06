import React from "react";
import { Briefcase } from "lucide-react";
import { VACANCIES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function VacanciesPage() {
  const { setSelectedForce, setSelectedPost, setActiveRoute } = usePlatform();

  const handlePrepareVacancy = (vac) => {
    setSelectedForce(vac.force);
    setSelectedPost(vac.post);
    setActiveRoute("login");
  };

  return (
    <div className="space-y-5">
      <div className="cmd-card p-5">
        <h2 className="text-xl font-extrabold flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-emerald-400" /> Latest Forces Vacancies
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Kisi bhi vacancy par click karke us force aur post ki direct tayyari shuru karein.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {VACANCIES_DATA.map((v) => (
          <div key={v.id} className="cmd-card p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-emerald-400">{v.forceName}</span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-red-600/20 text-red-300 font-bold">
                Last Date: {v.lastDate}
              </span>
            </div>
            <h3 className="text-lg font-extrabold">{v.post}</h3>
            <p className="text-xs text-slate-400">
              Qualification: {v.qual} • Age: {v.age}
            </p>
            <button
              type="button"
              onClick={() => handlePrepareVacancy(v)}
              className="mt-2 px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer"
            >
              Login &amp; Prepare for {v.post} →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}