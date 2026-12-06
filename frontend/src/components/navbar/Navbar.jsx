import React from "react";
import { Sun, Moon } from "lucide-react";
import { VACANCIES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function Navbar() {
  const {
    whiteMode,
    setWhiteMode,
    activeRoute,
    setActiveRoute,
    selectedForce,
    goToForceLogin,
    isLoggedIn,
    cadetName,
  } = usePlatform();

  return (
    <>
      <div className="bg-red-700 text-white py-1.5 px-4 text-xs flex items-center gap-3 overflow-hidden">
        <span className="font-extrabold uppercase tracking-wider shrink-0">
          LIVE VACANCIES &amp; APPLY
        </span>
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <span className="animate-marquee text-xs">
            {VACANCIES_DATA.map((v) => (
              <span key={v.id} className="mx-6">
                <strong>{v.forceName}:</strong> {v.post} ({v.qual}) — Apply Before{" "}
                <span className="underline font-bold">{v.lastDate}</span>
              </span>
            ))}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="px-2.5 py-0.5 rounded bg-white text-red-700 font-extrabold text-[11px] shrink-0 cursor-pointer"
        >
          Apply Now
        </button>
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-md border-b border-white/10 px-5 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center">
              PF
            </span>
            <div>
              <div className="font-extrabold text-sm tracking-wide">
                PAKFORCES COMMAND
              </div>
              <div className="text-[10px] text-slate-400">
                Initial Test &amp; Multi-Force Prep
              </div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {[
              { id: "home", label: "Home" },
              { id: "dashboard", label: "Dashboard" },
              { id: "vacancies", label: "Live Vacancies" },
              { id: "levels", label: "5-Level Prep" },
              { id: "cbt", label: "CBT Exam" },
              { id: "medical", label: "Physical & Medical" },
              { id: "video", label: "Short Guide" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveRoute(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  activeRoute === tab.id
                    ? "bg-emerald-500 text-slate-950 font-extrabold"
                    : "bg-white/5 hover:bg-emerald-500/15 hover:text-emerald-300"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setWhiteMode((m) => !m)}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
            >
              {whiteMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-300" />}
              <span>{whiteMode ? "Dark Mode" : "White Mode"}</span>
            </button>

            <button
              type="button"
              onClick={() => goToForceLogin(selectedForce)}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold cursor-pointer"
            >
              {isLoggedIn ? cadetName || "Cadet" : "Cadet Login"}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}