import React from "react";
import { Sun, Moon, Settings, UserCheck } from "lucide-react";
import { VACANCIES_LIST } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function Navbar() {
  const {
    darkMode,
    setDarkMode,
    activeRoute,
    setActiveRoute,
    selectedForce,
    openForceLogin,
    isLoggedIn,
    cadetName,
    currentProgress,
  } = usePlatform();

  return (
    <>
      {/* TOP RED LIVE VACANCIES TICKER + VIEW ALL JOBS */}
      <div className="bg-[#991b1b] text-white py-1.5 px-4 text-xs flex items-center gap-3 overflow-hidden border-b border-red-900/40">
        <span className="font-extrabold uppercase tracking-wider shrink-0 bg-red-950/60 px-2 py-0.5 rounded text-[11px]">
          LIVE VACANCIES
        </span>

        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <div className="animate-vacancy-ticker text-xs">
            {[...VACANCIES_LIST, ...VACANCIES_LIST].map((v, index) => (
              <span key={`${v.id}-${index}`} className="mx-6">
                <strong>{v.forceName}:</strong> {v.post} ({v.qual}) — Last Date:{" "}
                <span className="underline font-bold">{v.lastDate}</span>
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="px-3 py-1 rounded bg-white text-[#991b1b] hover:bg-amber-100 font-extrabold text-[11px] shrink-0 cursor-pointer transition"
        >
          View All Jobs
        </button>
      </div>

      {/* CLEAN MAIN NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-[#070b0e]/90 border-b border-slate-200 dark:border-white/10 px-5 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center shadow-sm">
              PF
            </span>
            <div>
              <div className="font-extrabold text-sm tracking-wide">
                PAKFORCES COMMAND
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                READINESS: {Math.min(100, currentProgress.completedLevels.length * 20)}% • LEVEL:{" "}
                {currentProgress.unlockedLevel}/5
              </div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            {[
              { id: "home", label: "Home" },
              { id: "dashboard", label: "Dashboard" },
              { id: "vacancies", label: "Live Vacancies" },
              { id: "cbt", label: "CBT Simulator" },
              { id: "medical", label: "Medical & BMI" },
              { id: "video", label: "Short Guide" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveRoute(item.id)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  activeRoute === item.id
                    ? "bg-emerald-600 text-white font-extrabold"
                    : "bg-slate-100 dark:bg-white/5 hover:bg-emerald-500/15"
                }`}
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setActiveRoute("dashboard")}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 flex items-center gap-1 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 flex items-center gap-1.5 cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            {isLoggedIn && cadetName ? (
              <button
                type="button"
                onClick={() => setActiveRoute("dashboard")}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{cadetName}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => openForceLogin(selectedForce)}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold cursor-pointer"
              >
                Cadet Login
              </button>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}