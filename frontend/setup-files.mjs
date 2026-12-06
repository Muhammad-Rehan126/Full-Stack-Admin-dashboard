import fs from "fs";
import path from "path";

const files = {
  "src/App.css": `:root {
  --bg-page: #05080d;
  --bg-card: #0c131d;
  --text-main: #f8fafc;
  --line: rgba(148, 163, 184, 0.14);
}

body.white-mode {
  --bg-page: #f5f7fb;
  --bg-card: #ffffff;
  --text-main: #0f172a;
  --line: rgba(15, 23, 42, 0.12);
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-page);
  color: var(--text-main);
  font-family: "Inter", system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.cmd-card {
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 16px;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.cmd-card:hover {
  transform: translateY(-4px);
  border-color: rgba(16, 185, 129, 0.5);
  box-shadow: 0 18px 34px -14px rgba(16, 185, 129, 0.22);
}

.army-card:hover {
  border-color: rgba(16, 185, 129, 0.8);
  box-shadow: 0 18px 36px -14px rgba(16, 185, 129, 0.3);
}

.navy-card:hover {
  border-color: rgba(56, 189, 248, 0.8);
  box-shadow: 0 18px 36px -14px rgba(56, 189, 248, 0.3);
}

.airforce-card:hover {
  border-color: rgba(251, 191, 36, 0.8);
  box-shadow: 0 18px 36px -14px rgba(251, 191, 36, 0.3);
}

.feature-arrow {
  display: inline-block;
  transition: transform 0.2s ease;
}

.cmd-card:hover .feature-arrow {
  transform: translateX(4px);
}

.nav-pill {
  transition: background-color 0.2s ease, color 0.2s ease;
}

.nav-pill:hover {
  background-color: rgba(16, 185, 129, 0.16);
  color: #10b981;
}

@keyframes tickerSlide {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

.ticker-move {
  display: flex;
  width: max-content;
  animation: tickerSlide 24s linear infinite;
}

.ticker-move:hover {
  animation-play-state: paused;
}
`,

  "src/data/forcesData.js": `export const FORCES_DATA = {
  army: {
    id: "army",
    name: "PAK ARMY",
    subtitle: "PMA Long Course, TCC, AFNS, AMC, Clerk & Sepahi",
    image: "/images/army-bg.jpg",
    badgeClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/35",
    textBoxClass: "bg-emerald-950/75 text-emerald-200 border-emerald-500/35",
    btnClass: "bg-emerald-500 hover:bg-emerald-400 text-slate-950",
    posts: [
      { id: "pma", title: "PMA Long Course", qual: "FA / FSc (55-60% min)", age: "17-22 Yrs", status: "Active" },
      { id: "afns", title: "AFNS", qual: "FSc Pre-Medical (Female)", age: "17-25 Yrs", status: "Active" },
      { id: "amc", title: "AMC", qual: "MBBS / Pre-Medical", age: "Up to 28 Yrs", status: "Active" },
      { id: "tcc", title: "TCC", qual: "FSc Pre-Engineering", age: "17-21 Yrs", status: "Active" },
      { id: "clerk", title: "Clerk", qual: "Intermediate (FA/FSc/ICS)", age: "17.5-23 Yrs", status: "Active" },
      { id: "sepahi", title: "Sepahi", qual: "Matric (Science / Arts)", age: "17.5-23 Yrs", status: "Active" },
    ],
  },
  navy: {
    id: "navy",
    name: "PAK NAVY",
    subtitle: "PN Cadet, Marine Sailor, Technical Sailor & SSC",
    image: "/images/navy-bg.jpg",
    badgeClass: "bg-sky-500/15 text-sky-400 border-sky-500/35",
    textBoxClass: "bg-sky-950/75 text-sky-200 border-sky-500/35",
    btnClass: "bg-sky-500 hover:bg-sky-400 text-slate-950",
    posts: [
      { id: "pn-cadet", title: "PN Cadet", qual: "FSc / ICS (60% min)", age: "16.5-21 Yrs", status: "Active" },
      { id: "marine-sailor", title: "Marine Sailor", qual: "Matric Science (60% min)", age: "17-21 Yrs", status: "Active" },
      { id: "technical-sailor", title: "Technical Sailor", qual: "Matric Science (65% min)", age: "17-21 Yrs", status: "Active" },
      { id: "ssc-navy", title: "Short Service Commission", qual: "Graduate / BS / BE", age: "Up to 28-30 Yrs", status: "Active" },
    ],
  },
  airforce: {
    id: "airforce",
    name: "PAK AIR FORCE",
    subtitle: "GD Pilot, Aeronautical Engg, Airmen & Logistics/Admin",
    image: "/images/airforce-bg.jpg",
    badgeClass: "bg-amber-400/15 text-amber-300 border-amber-400/35",
    textBoxClass: "bg-amber-950/75 text-amber-200 border-amber-400/35",
    btnClass: "bg-amber-400 hover:bg-amber-300 text-slate-950",
    posts: [
      { id: "gd-pilot", title: "GD Pilot", qual: "FA / FSc / ICS (60% min)", age: "16.5-22 Yrs", status: "Active" },
      { id: "aero-engg", title: "Aeronautical Engineering", qual: "FSc Pre-Engineering", age: "16.5-22 Yrs", status: "Active" },
      { id: "airmen", title: "Airmen", qual: "Matric Science (60% min)", age: "16-22 Yrs", status: "Active" },
      { id: "logistics-admin", title: "Logistics & Admin", qual: "Intermediate (FA/FSc/ICS)", age: "16.5-22 Yrs", status: "Active" },
    ],
  },
};

export const VACANCIES_DATA = [
  { id: "vac-1", force: "army", forceName: "PAK ARMY", post: "PMA Long Course", qual: "FA / FSc (55-60% min)", age: "17-22 Yrs", lastDate: "15 Dec 2026" },
  { id: "vac-2", force: "army", forceName: "PAK ARMY", post: "AFNS", qual: "FSc Pre-Medical (Female)", age: "17-25 Yrs", lastDate: "28 Dec 2026" },
  { id: "vac-3", force: "navy", forceName: "PAK NAVY", post: "PN Cadet", qual: "FSc / ICS (60% min)", age: "16.5-21 Yrs", lastDate: "18 Dec 2026" },
  { id: "vac-4", force: "airforce", forceName: "PAK AIR FORCE", post: "GD Pilot", qual: "FA / FSc / ICS (60% min)", age: "16.5-22 Yrs", lastDate: "22 Dec 2026" },
];

export const GUIDANCE_VIDEO_DATA = {
  title: "Initial Test, 5-Level Prep & Medical Guidance",
  duration: "03:30 Short Guide",
  src: "/videos/guidance.mp4",
  points: [
    "Level 1 pass karne ke baad hi Level 2 unlock hota hai - aapki progress save rehti hai.",
    "Verbal, Non-Verbal aur Academic (Physics, Math, Chemistry, English) par balanced focus rakhein.",
    "CBT timer aur Physical/BMI standards ki practice test se pehle zaroor karein.",
  ],
};

const BANK = {
  Verbal: [
    { q: "Complete series: 2, 6, 12, 20, 30, ?", options: ["36", "40", "42", "48"], ans: 2, exp: "Differences +4, +6, +8, +10, +12 -> 42." },
    { q: "Soldier is to Rifle as Pilot is to:", options: ["Aircraft", "Ship", "Tank", "Train"], ans: 0, exp: "Pilot operates an aircraft." },
    { q: "If A=1, B=2, C=3, sum of CAD is:", options: ["7", "8", "9", "10"], ans: 1, exp: "3 + 1 + 4 = 8." },
    { q: "Odd one out:", options: ["Karachi", "Lahore", "Islamabad", "Punjab"], ans: 3, exp: "Punjab is a province; others are cities." },
  ],
  "Non-Verbal": [
    { q: "Rotating an arrow 180 deg clockwise points:", options: ["Same side", "Opposite side", "90 deg left", "90 deg right"], ans: 1, exp: "180 deg rotation reverses direction." },
    { q: "Next dot count in 1, 3, 5, 7, ?", options: ["8", "9", "10", "11"], ans: 1, exp: "Odd series increases by +2 -> 9." },
    { q: "Vertical mirror image of 'b' looks like:", options: ["d", "p", "q", "b"], ans: 0, exp: "Left-right flip of 'b' is 'd'." },
    { q: "Odd visual shape: Triangle, Square, Pentagon, Circle", options: ["Triangle", "Square", "Pentagon", "Circle"], ans: 3, exp: "Circle has no straight sides." },
  ],
  Physics: [
    { q: "SI unit of electric current is:", options: ["Volt", "Coulomb", "Ampere", "Ohm"], ans: 2, exp: "Electric current is measured in Ampere (A)." },
    { q: "Kinetic energy formula is:", options: ["mgh", "0.5 * m * v^2", "F * d", "m * a"], ans: 1, exp: "KE = 1/2 mv^2." },
    { q: "Speed of light in vacuum is approx:", options: ["3x10^6 m/s", "3x10^8 m/s", "3x10^5 m/s", "1.5x10^8 m/s"], ans: 1, exp: "Speed of light is ~3 x 10^8 m/s." },
    { q: "Unit of resistance is:", options: ["Ohm", "Henry", "Tesla", "Watt"], ans: 0, exp: "Electrical resistance unit is Ohm." },
  ],
  Math: [
    { q: "Derivative of x^2 w.r.t x is:", options: ["x", "2x", "x^2", "2"], ans: 1, exp: "d/dx(x^2) = 2x." },
    { q: "Value of cos(60 deg) is:", options: ["1", "0.5", "0", "-0.5"], ans: 1, exp: "cos(60 deg) = 0.5." },
    { q: "Value of log10(100) is:", options: ["1", "2", "10", "100"], ans: 1, exp: "10^2 = 100 -> 2." },
    { q: "Sum of angles on a straight line is:", options: ["90 deg", "180 deg", "270 deg", "360 deg"], ans: 1, exp: "Straight line angle is 180 deg." },
  ],
  Chemistry: [
    { q: "Atomic number of Carbon is:", options: ["4", "6", "8", "12"], ans: 1, exp: "Carbon has atomic number 6." },
    { q: "pH of neutral pure water is:", options: ["5", "7", "9", "14"], ans: 1, exp: "Neutral pH = 7." },
    { q: "Formula of common salt is:", options: ["NaCl", "KCl", "NaOH", "CaO"], ans: 0, exp: "Sodium chloride is NaCl." },
    { q: "Gas supporting combustion is:", options: ["Nitrogen", "Oxygen", "Argon", "Helium"], ans: 1, exp: "Oxygen supports burning." },
  ],
  English: [
    { q: "Synonym of 'BRAVE' is:", options: ["Timid", "Courageous", "Weak", "Shy"], ans: 1, exp: "Courageous means brave." },
    { q: "Antonym of 'VICTORY' is:", options: ["Win", "Defeat", "Success", "Glory"], ans: 1, exp: "Opposite of victory is defeat." },
    { q: "He is senior ___ me.", options: ["than", "to", "from", "by"], ans: 1, exp: "Senior takes 'to'." },
    { q: "Correct spelling is:", options: ["Discipline", "Disipline", "Disciplin", "Discpline"], ans: 0, exp: "Correct spelling is Discipline." },
  ],
};

export function generateLevelMcqs(forceId, postTitle, level, count = 320) {
  const total = Math.min(350, Math.max(300, count));
  const cats = Object.keys(BANK);
  return Array.from({ length: total }, (_, idx) => {
    const cat = cats[idx % cats.length];
    const item = BANK[cat][idx % BANK[cat].length];
    return {
      id: \`\${forceId}-\${postTitle}-L\${level}-\${idx + 1}\`,
      number: idx + 1,
      level,
      category: cat,
      question: \`Level \${level} [\${cat}]: \${item.q}\`,
      options: item.options,
      correctAnswer: item.ans,
      explanation: item.exp,
    };
  });
}
`,

  "src/context/PlatformContext.jsx": `import React, { createContext, useContext, useState, useEffect } from "react";
import { FORCES_DATA } from "../data/forcesData";

const PlatformContext = createContext(null);
const STORAGE_KEY = "pakforces_platform_progress_v1";

function readSavedProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function PlatformProvider({ children }) {
  const [whiteMode, setWhiteMode] = useState(false);
  const [activeRoute, setActiveRoute] = useState("home");
  const [selectedForce, setSelectedForce] = useState("army");
  const [selectedPost, setSelectedPost] = useState("PMA Long Course");
  const [cadetName, setCadetName] = useState("");
  const [cadetEmail, setCadetEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [fiveMinNotice, setFiveMinNotice] = useState(false);
  const [progressMap, setProgressMap] = useState(readSavedProgress);
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(68);

  useEffect(() => {
    document.body.classList.toggle("white-mode", whiteMode);
  }, [whiteMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {}
  }, [progressMap]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!isLoggedIn) setFiveMinNotice(true);
    }, 300000);
    return () => clearTimeout(t);
  }, [isLoggedIn]);

  const forceConfig = FORCES_DATA[selectedForce] || FORCES_DATA.army;
  const progressKey = \`\${selectedForce}-\${selectedPost}\`;
  const currentProgress = progressMap[progressKey] || {
    unlockedLevel: 1,
    completedLevels: [],
    scores: {},
  };

  const goToForceLogin = (forceId) => {
    const f = FORCES_DATA[forceId] || FORCES_DATA.army;
    setSelectedForce(forceId);
    setSelectedPost(f.posts[0].title);
    setActiveRoute("login");
  };

  const completeLogin = ({ forceId, postTitle, name, email }) => {
    setSelectedForce(forceId);
    setSelectedPost(postTitle);
    setCadetName(name);
    setCadetEmail(email);
    setIsLoggedIn(true);
    setActiveRoute("levels");
  };

  const recordLevelResult = (forceId, postTitle, level, scorePct) => {
    const key = \`\${forceId}-\${postTitle}\`;
    const passed = scorePct >= 60;

    setProgressMap((prev) => {
      const existing = prev[key] || {
        unlockedLevel: 1,
        completedLevels: [],
        scores: {},
      };
      const nextCompleted = passed
        ? Array.from(new Set([...existing.completedLevels, level]))
        : existing.completedLevels;
      const nextUnlocked = passed
        ? Math.min(5, Math.max(existing.unlockedLevel, level + 1))
        : existing.unlockedLevel;

      return {
        ...prev,
        [key]: {
          unlockedLevel: nextUnlocked,
          completedLevels: nextCompleted,
          scores: { ...existing.scores, [level]: scorePct },
        },
      };
    });

    return passed;
  };

  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiLabel = bmi < 18.5 ? "Underweight" : bmi > 25 ? "Overweight" : "Fit Standard";

  return (
    <PlatformContext.Provider
      value={{
        whiteMode, setWhiteMode, activeRoute, setActiveRoute,
        selectedForce, setSelectedForce, selectedPost, setSelectedPost,
        cadetName, cadetEmail, isLoggedIn, fiveMinNotice,
        forceConfig, currentProgress, progressMap,
        goToForceLogin, completeLogin, recordLevelResult,
        heightCm, setHeightCm, weightKg, setWeightKg, bmi, bmiLabel,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  return useContext(PlatformContext);
}
`,

  "src/components/navbar/Navbar.jsx": `import React from "react";
import { Sun, Moon } from "lucide-react";
import { VACANCIES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function Navbar() {
  const {
    whiteMode, setWhiteMode, activeRoute, setActiveRoute,
    selectedForce, goToForceLogin, isLoggedIn, cadetName,
  } = usePlatform();

  return (
    <>
      <div className="bg-red-700 text-white py-1.5 px-4 text-xs flex items-center gap-3 overflow-hidden">
        <span className="font-extrabold uppercase tracking-wider shrink-0">
          LIVE VACANCIES &amp; APPLY
        </span>
        <div className="flex-1 overflow-hidden">
          <div className="ticker-move">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex shrink-0">
                {VACANCIES_DATA.map((v) => (
                  <span key={\`\${loop}-\${v.id}\`} className="mx-6">
                    <strong>{v.forceName}:</strong> {v.post} ({v.qual}) - Apply Before{" "}
                    <span className="underline font-bold">{v.lastDate}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setActiveRoute("vacancies")}
          className="px-2.5 py-0.5 rounded bg-white text-red-700 font-extrabold text-[11px] shrink-0 cursor-pointer"
        >
          Apply Now
        </button>
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-md border-b border-slate-800/40 px-5 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center">
              PF
            </span>
            <div>
              <div className="font-extrabold text-sm tracking-wide">PAKFORCES COMMAND</div>
              <div className="text-[10px] text-slate-400">Initial Test &amp; Multi-Force Prep</div>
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
                className={\`nav-pill px-3 py-1.5 rounded-lg cursor-pointer \${
                  activeRoute === tab.id
                    ? "bg-emerald-500 text-slate-950 font-extrabold"
                    : "bg-slate-800/80 text-slate-200"
                }\`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setWhiteMode((m) => !m)}
              className="nav-pill px-3 py-1.5 rounded-lg bg-slate-800/90 text-slate-200 flex items-center gap-1.5 cursor-pointer"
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
`,

  "src/components/navbar/pages/DashboardPage.jsx": `import React from "react";
import { Award, Layers, Activity, Briefcase } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";
import { VACANCIES_DATA } from "../../../data/forcesData";

const LEVELS = [1, 2, 3, 4, 5];

export default function DashboardPage() {
  const { forceConfig, selectedPost, currentProgress, bmi, bmiLabel, setActiveRoute } = usePlatform();

  return (
    <div className="space-y-6">
      <div className="cmd-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className={\`text-xs font-bold px-2.5 py-0.5 rounded-full border \${forceConfig.badgeClass}\`}>
            {forceConfig.name} • {selectedPost}
          </span>
          <h2 className="text-2xl font-extrabold mt-2">Cadet Progress &amp; Command Dashboard</h2>
          <p className="text-xs text-slate-400 mt-1">
            Current Unlocked Level: <strong>Level {currentProgress.unlockedLevel}</strong> • Saved automatically
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveRoute("levels")}
          className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs cursor-pointer"
        >
          Continue Level {currentProgress.unlockedLevel} →
        </button>
      </div>

      <div className="cmd-card p-6 space-y-4">
        <h3 className="text-base font-extrabold flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> Level-by-Level Progress
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {LEVELS.map((lvl) => {
            const done = currentProgress.completedLevels.includes(lvl);
            const unlocked = lvl <= currentProgress.unlockedLevel;
            const score = currentProgress.scores[lvl];
            return (
              <div key={lvl} className="p-4 rounded-xl bg-slate-950/85 border border-slate-800 space-y-1">
                <div className="text-xs font-bold text-emerald-400">Level {lvl}</div>
                <div className="text-sm font-extrabold">{done ? "Passed" : unlocked ? "Unlocked" : "Locked"}</div>
                <div className="text-xs text-slate-400">Score: {score !== undefined ? \`\${score}%\` : "-"}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div onClick={() => setActiveRoute("levels")} className="cmd-card p-5 cursor-pointer">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-amber-300" /> MCQ Bank</span>
            <span className="feature-arrow text-amber-300">→</span>
          </div>
          <p className="text-xs text-slate-400">320 MCQs per level across all 5 levels.</p>
        </div>
        <div onClick={() => setActiveRoute("medical")} className="cmd-card p-5 cursor-pointer">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-emerald-400" /> BMI Status</span>
            <span className="feature-arrow text-emerald-400">→</span>
          </div>
          <p className="text-xs text-slate-400">BMI: <strong>{bmi}</strong> ({bmiLabel})</p>
        </div>
        <div onClick={() => setActiveRoute("vacancies")} className="cmd-card p-5 cursor-pointer">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-sky-400" /> Open Vacancies</span>
            <span className="feature-arrow text-sky-400">→</span>
          </div>
          <p className="text-xs text-slate-400">{VACANCIES_DATA.length} active batches available.</p>
        </div>
      </div>
    </div>
  );
}
`,

  "src/components/navbar/pages/VacanciesPage.jsx": `import React from "react";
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
            <p className="text-xs text-slate-400">Qualification: {v.qual} • Age: {v.age}</p>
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
`,

  "src/components/navbar/pages/PhysicalMedicalPage.jsx": `import React, { useState } from "react";
import { Activity } from "lucide-react";
import { usePlatform } from "../../../context/PlatformContext";

export default function PhysicalMedicalPage() {
  const { heightCm, setHeightCm, weightKg, setWeightKg, bmi, bmiLabel } = usePlatform();
  const [checks, setChecks] = useState({ vision: true, run: true, stamina: false });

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
`,

  "src/components/navbar/pages/GuidanceShortsPage.jsx": `import React from "react";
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
      <video controls src={GUIDANCE_VIDEO_DATA.src} className="w-full max-h-[340px] rounded-xl bg-black border border-slate-800">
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
`,

  "src/components/army/ArmyCard.jsx": `import React from "react";
import { Shield } from "lucide-react";
import { FORCES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function ArmyCard() {
  const { goToForceLogin } = usePlatform();
  const f = FORCES_DATA.army;

  return (
    <div onClick={() => goToForceLogin("army")} className="cmd-card army-card p-5 flex flex-col justify-between cursor-pointer">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={\`w-10 h-10 rounded-xl border flex items-center justify-center \${f.badgeClass}\`}>
            <Shield className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300">
            {f.posts.length} Main Posts
          </span>
        </div>
        <h3 className={\`text-base font-extrabold px-2.5 py-1 rounded-md border inline-block \${f.textBoxClass}\`}>{f.name}</h3>
        <p className={\`text-xs mt-2 p-2 rounded-lg border \${f.textBoxClass}\`}>{f.subtitle}</p>
        <div className="mt-3 space-y-1.5 text-xs">
          {f.posts.slice(0, 3).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-1 border-b border-slate-800/70">
              <span>• {p.title}</span>
              <span className="text-emerald-400 font-semibold">{p.status}</span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className={\`mt-4 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold cursor-pointer transition \${f.btnClass}\`}>
        Select PAK ARMY &amp; Login →
      </button>
    </div>
  );
}
`,

  "src/components/army/pages/ArmyLoginPage.jsx": `import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FORCES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function ArmyLoginPage() {
  const { completeLogin, setActiveRoute, progressMap, cadetName, cadetEmail } = usePlatform();
  const f = FORCES_DATA.army;
  const [postTitle, setPostTitle] = useState(f.posts[0].title);
  const [name, setName] = useState(cadetName);
  const [email, setEmail] = useState(cadetEmail);
  const startLvl = progressMap[\`army-\${postTitle}\`]?.unlockedLevel || 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    completeLogin({ forceId: "army", postTitle, name, email });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div
        className="min-h-[280px] p-7 flex flex-col justify-between text-white"
        style={{
          backgroundImage: \`linear-gradient(180deg, rgba(5,8,13,0.45), rgba(5,8,13,0.92)), url("\${f.image}")\`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className={\`w-fit text-xs font-extrabold px-3 py-1 rounded-full border \${f.badgeClass}\`}>{f.name}</span>
        <div>
          <h2 className="text-2xl font-extrabold">{f.name} Login</h2>
          <p className="text-xs text-slate-300 mt-1">{f.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 bg-slate-900/95 text-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">Army Post &amp; Cadet Login</h3>
          <button type="button" onClick={() => setActiveRoute("home")} className="text-xs text-emerald-400 flex items-center gap-1 cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </button>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Select PAK ARMY Post</label>
          <select value={postTitle} onChange={(e) => setPostTitle(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs">
            {f.posts.map((p) => (
              <option key={p.id} value={p.title}>{p.title} ({p.qual})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Cadet Name</label>
          <input type="text" required placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Email</label>
          <input type="email" required placeholder="cadet@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <button type="submit" className={\`w-full py-2.5 rounded-xl font-extrabold text-xs cursor-pointer \${f.btnClass}\`}>
          Enter {postTitle} (Start Level {startLvl})
        </button>
      </form>
    </div>
  );
}
`,

  "src/components/army/pages/ArmyLevelsPage.jsx": `import React, { useState, useMemo } from "react";
import { Lock, Unlock } from "lucide-react";
import { FORCES_DATA, generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];

export default function ArmyLevelsPage() {
  const { selectedPost, currentProgress, recordLevelResult, setActiveRoute } = usePlatform();
  const f = FORCES_DATA.army;

  const [level, setLevel] = useState(currentProgress.unlockedLevel || 1);
  const [cat, setCat] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const [showTicked, setShowTicked] = useState(true);

  const mcqs = useMemo(() => generateLevelMcqs("army", selectedPost, level, 320), [selectedPost, level]);
  const filtered = useMemo(() => (cat === "All" ? mcqs : mcqs.filter((q) => q.category === cat)), [mcqs, cat]);

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice(pageIdx * PER_PAGE, pageIdx * PER_PAGE + PER_PAGE);

  const onLevelPick = (lvl) => {
    if (lvl > currentProgress.unlockedLevel) {
      alert(\`Level \${lvl} locked hai! Pehle Level \${currentProgress.unlockedLevel} pass karein.\`);
      return;
    }
    setLevel(lvl);
    setPageIdx(0);
  };

  const onFinishLevel = () => {
    const sample = 20;
    let right = 0;
    for (let i = 0; i < sample; i++) {
      if (picked[mcqs[i].id] === mcqs[i].correctAnswer) right++;
    }
    const pct = Math.round((right / sample) * 100);
    const passed = recordLevelResult("army", selectedPost, level, pct);
    alert(
      passed
        ? \`Army Level \${level} Score: \${pct}% - Pass! Agla level unlock aur save ho gaya.\`
        : \`Army Level \${level} Score: \${pct}% - Next level unlock karne ke liye kam az kam 60% zaroori hai.\`
    );
    if (passed && level < 5) {
      setLevel(level + 1);
      setPageIdx(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="cmd-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className={\`text-xs font-bold px-2.5 py-0.5 rounded-full border \${f.badgeClass}\`}>{f.name} • {selectedPost}</span>
          <h2 className="text-xl font-extrabold mt-2">Army 5-Level Prep ({mcqs.length} MCQs / Level)</h2>
          <p className="text-xs text-slate-400">Unlocked Level: <strong>Level {currentProgress.unlockedLevel}</strong></p>
        </div>
        <button type="button" onClick={() => setActiveRoute("dashboard")} className="px-3.5 py-2 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer">
          Progress Dashboard
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {LEVELS.map((lvl) => {
          const unlocked = lvl <= currentProgress.unlockedLevel;
          const done = currentProgress.completedLevels.includes(lvl);
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onLevelPick(lvl)}
              className={\`p-3.5 rounded-xl border text-left cursor-pointer \${
                level === lvl
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold"
                  : unlocked
                  ? "bg-slate-900 text-white border-emerald-500/35"
                  : "bg-slate-950 text-slate-500 border-slate-800 opacity-75"
              }\`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Level {lvl}</span>
                {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-red-400" />}
              </div>
              <div className="text-[11px] mt-1">{done ? \`Passed (\${currentProgress.scores[lvl] || 75}%)\` : unlocked ? "Unlocked" : "Locked"}</div>
            </button>
          );
        })}
      </div>

      <div className="cmd-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {["All", "Verbal", "Non-Verbal", "Physics", "Math", "Chemistry", "English"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCat(c); setPageIdx(0); }}
                className={\`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer \${cat === c ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-200"}\`}
              >
                {c}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setShowTicked((s) => !s)} className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-pointer">
            {showTicked ? "Hide Ticked" : "Show Ticked"}
          </button>
        </div>

        <div className="space-y-2.5">
          {slice.map((q) => (
            <div key={q.id} className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-white">
                <span className="text-emerald-400 mr-1.5">Q{q.number}.</span>{q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isTicked = showTicked && idx === q.correctAnswer;
                  const isPicked = picked[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: idx }))}
                      className={\`p-2 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer \${
                        isTicked
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                          : isPicked
                          ? "bg-sky-500/20 border-sky-400 text-sky-200"
                          : "bg-slate-900 border-slate-800 text-slate-300"
                      }\`}
                    >
                      <span><strong>{String.fromCharCode(65 + idx)}.</strong> {opt}</span>
                      {isTicked && <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 font-extrabold">✓ Tick</span>}
                    </button>
                  );
                })}
              </div>
              {showTicked && (
                <p className="text-[11px] text-emerald-300">
                  <strong>Ticked Answer:</strong> {String.fromCharCode(65 + q.correctAnswer)} - {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button type="button" disabled={pageIdx === 0} onClick={() => setPageIdx((p) => Math.max(0, p - 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">← Prev</button>
            <span>Page {pageIdx + 1} / {totalPages}</span>
            <button type="button" disabled={pageIdx >= totalPages - 1} onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">Next →</button>
          </div>
          <button type="button" onClick={onFinishLevel} className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold cursor-pointer">
            Complete Level {level} &amp; Unlock Next
          </button>
        </div>
      </div>
    </div>
  );
}
`,

  "src/components/army/pages/ArmyCbtPage.jsx": `import React, { useState, useEffect, useMemo } from "react";
import { generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function ArmyCbtPage() {
  const { selectedPost } = usePlatform();
  const questions = useMemo(() => generateLevelMcqs("army", selectedPost, 1, 320).slice(0, 10), [selectedPost]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState({});
  const [secs, setSecs] = useState(600);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || secs <= 0) return;
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [done, secs]);

  return (
    <div className="cmd-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">PAK ARMY CBT Simulator ({selectedPost})</h2>
        <span className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 font-mono text-xs font-bold">
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>

      {!done ? (
        <div className="space-y-3">
          <p className="text-sm font-bold">Q{idx + 1}. {questions[idx]?.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {questions[idx]?.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAns((a) => ({ ...a, [idx]: i }))}
                className={\`p-2.5 rounded-xl text-left text-xs border cursor-pointer \${
                  ans[idx] === i ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold" : "bg-slate-950/80 border-slate-800"
                }\`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold disabled:opacity-40 cursor-pointer">Prev</button>
            {idx < questions.length - 1 ? (
              <button type="button" onClick={() => setIdx((i) => i + 1)} className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer">Next</button>
            ) : (
              <button type="button" onClick={() => setDone(true)} className="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer">Submit CBT</button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-emerald-500/40 space-y-2">
          <div className="text-sm font-extrabold text-emerald-400">CBT Completed</div>
          <p className="text-xs text-slate-300">Attempted {Object.keys(ans).length} / {questions.length} questions.</p>
          <button type="button" onClick={() => { setDone(false); setAns({}); setIdx(0); setSecs(600); }} className="px-3.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-extrabold cursor-pointer">Restart</button>
        </div>
      )}
    </div>
  );
}
`,

  "src/components/navy/NavyCard.jsx": `import React from "react";
import { Anchor } from "lucide-react";
import { FORCES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function NavyCard() {
  const { goToForceLogin } = usePlatform();
  const f = FORCES_DATA.navy;

  return (
    <div onClick={() => goToForceLogin("navy")} className="cmd-card navy-card p-5 flex flex-col justify-between cursor-pointer">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={\`w-10 h-10 rounded-xl border flex items-center justify-center \${f.badgeClass}\`}>
            <Anchor className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300">
            {f.posts.length} Main Posts
          </span>
        </div>
        <h3 className={\`text-base font-extrabold px-2.5 py-1 rounded-md border inline-block \${f.textBoxClass}\`}>{f.name}</h3>
        <p className={\`text-xs mt-2 p-2 rounded-lg border \${f.textBoxClass}\`}>{f.subtitle}</p>
        <div className="mt-3 space-y-1.5 text-xs">
          {f.posts.slice(0, 3).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-1 border-b border-slate-800/70">
              <span>• {p.title}</span>
              <span className="text-sky-400 font-semibold">{p.status}</span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className={\`mt-4 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold cursor-pointer transition \${f.btnClass}\`}>
        Select PAK NAVY &amp; Login →
      </button>
    </div>
  );
}
`,

  "src/components/navy/pages/NavyLoginPage.jsx": `import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FORCES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function NavyLoginPage() {
  const { completeLogin, setActiveRoute, progressMap, cadetName, cadetEmail } = usePlatform();
  const f = FORCES_DATA.navy;
  const [postTitle, setPostTitle] = useState(f.posts[0].title);
  const [name, setName] = useState(cadetName);
  const [email, setEmail] = useState(cadetEmail);
  const startLvl = progressMap[\`navy-\${postTitle}\`]?.unlockedLevel || 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    completeLogin({ forceId: "navy", postTitle, name, email });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div
        className="min-h-[280px] p-7 flex flex-col justify-between text-white"
        style={{
          backgroundImage: \`linear-gradient(180deg, rgba(5,8,13,0.45), rgba(5,8,13,0.92)), url("\${f.image}")\`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className={\`w-fit text-xs font-extrabold px-3 py-1 rounded-full border \${f.badgeClass}\`}>{f.name}</span>
        <div>
          <h2 className="text-2xl font-extrabold">{f.name} Login</h2>
          <p className="text-xs text-slate-300 mt-1">{f.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 bg-slate-900/95 text-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">Navy Post &amp; Cadet Login</h3>
          <button type="button" onClick={() => setActiveRoute("home")} className="text-xs text-sky-400 flex items-center gap-1 cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </button>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Select PAK NAVY Post</label>
          <select value={postTitle} onChange={(e) => setPostTitle(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs">
            {f.posts.map((p) => (
              <option key={p.id} value={p.title}>{p.title} ({p.qual})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Cadet Name</label>
          <input type="text" required placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Email</label>
          <input type="email" required placeholder="cadet@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <button type="submit" className={\`w-full py-2.5 rounded-xl font-extrabold text-xs cursor-pointer \${f.btnClass}\`}>
          Enter {postTitle} (Start Level {startLvl})
        </button>
      </form>
    </div>
  );
}
`,

  "src/components/navy/pages/NavyLevelsPage.jsx": `import React, { useState, useMemo } from "react";
import { Lock, Unlock } from "lucide-react";
import { FORCES_DATA, generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];

export default function NavyLevelsPage() {
  const { selectedPost, currentProgress, recordLevelResult, setActiveRoute } = usePlatform();
  const f = FORCES_DATA.navy;

  const [level, setLevel] = useState(currentProgress.unlockedLevel || 1);
  const [cat, setCat] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const [showTicked, setShowTicked] = useState(true);

  const mcqs = useMemo(() => generateLevelMcqs("navy", selectedPost, level, 320), [selectedPost, level]);
  const filtered = useMemo(() => (cat === "All" ? mcqs : mcqs.filter((q) => q.category === cat)), [mcqs, cat]);

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice(pageIdx * PER_PAGE, pageIdx * PER_PAGE + PER_PAGE);

  const onLevelPick = (lvl) => {
    if (lvl > currentProgress.unlockedLevel) {
      alert(\`Level \${lvl} locked hai! Pehle Level \${currentProgress.unlockedLevel} pass karein.\`);
      return;
    }
    setLevel(lvl);
    setPageIdx(0);
  };

  const onFinishLevel = () => {
    const sample = 20;
    let right = 0;
    for (let i = 0; i < sample; i++) {
      if (picked[mcqs[i].id] === mcqs[i].correctAnswer) right++;
    }
    const pct = Math.round((right / sample) * 100);
    const passed = recordLevelResult("navy", selectedPost, level, pct);
    alert(
      passed
        ? \`Navy Level \${level} Score: \${pct}% - Pass! Agla level unlock aur save ho gaya.\`
        : \`Navy Level \${level} Score: \${pct}% - Next level unlock karne ke liye kam az kam 60% zaroori hai.\`
    );
    if (passed && level < 5) {
      setLevel(level + 1);
      setPageIdx(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="cmd-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className={\`text-xs font-bold px-2.5 py-0.5 rounded-full border \${f.badgeClass}\`}>{f.name} • {selectedPost}</span>
          <h2 className="text-xl font-extrabold mt-2">Navy 5-Level Prep ({mcqs.length} MCQs / Level)</h2>
          <p className="text-xs text-slate-400">Unlocked Level: <strong>Level {currentProgress.unlockedLevel}</strong></p>
        </div>
        <button type="button" onClick={() => setActiveRoute("dashboard")} className="px-3.5 py-2 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer">
          Progress Dashboard
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {LEVELS.map((lvl) => {
          const unlocked = lvl <= currentProgress.unlockedLevel;
          const done = currentProgress.completedLevels.includes(lvl);
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onLevelPick(lvl)}
              className={\`p-3.5 rounded-xl border text-left cursor-pointer \${
                level === lvl
                  ? "bg-sky-500 text-slate-950 border-sky-400 font-extrabold"
                  : unlocked
                  ? "bg-slate-900 text-white border-sky-500/35"
                  : "bg-slate-950 text-slate-500 border-slate-800 opacity-75"
              }\`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Level {lvl}</span>
                {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-red-400" />}
              </div>
              <div className="text-[11px] mt-1">{done ? \`Passed (\${currentProgress.scores[lvl] || 75}%)\` : unlocked ? "Unlocked" : "Locked"}</div>
            </button>
          );
        })}
      </div>

      <div className="cmd-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {["All", "Verbal", "Non-Verbal", "Physics", "Math", "Chemistry", "English"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCat(c); setPageIdx(0); }}
                className={\`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer \${cat === c ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-200"}\`}
              >
                {c}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setShowTicked((s) => !s)} className="px-3 py-1 rounded-lg text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40 cursor-pointer">
            {showTicked ? "Hide Ticked" : "Show Ticked"}
          </button>
        </div>

        <div className="space-y-2.5">
          {slice.map((q) => (
            <div key={q.id} className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-white">
                <span className="text-sky-400 mr-1.5">Q{q.number}.</span>{q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isTicked = showTicked && idx === q.correctAnswer;
                  const isPicked = picked[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: idx }))}
                      className={\`p-2 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer \${
                        isTicked
                          ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold"
                          : isPicked
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                          : "bg-slate-900 border-slate-800 text-slate-300"
                      }\`}
                    >
                      <span><strong>{String.fromCharCode(65 + idx)}.</strong> {opt}</span>
                      {isTicked && <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500 text-slate-950 font-extrabold">✓ Tick</span>}
                    </button>
                  );
                })}
              </div>
              {showTicked && (
                <p className="text-[11px] text-sky-300">
                  <strong>Ticked Answer:</strong> {String.fromCharCode(65 + q.correctAnswer)} - {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button type="button" disabled={pageIdx === 0} onClick={() => setPageIdx((p) => Math.max(0, p - 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">← Prev</button>
            <span>Page {pageIdx + 1} / {totalPages}</span>
            <button type="button" disabled={pageIdx >= totalPages - 1} onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">Next →</button>
          </div>
          <button type="button" onClick={onFinishLevel} className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold cursor-pointer">
            Complete Level {level} &amp; Unlock Next
          </button>
        </div>
      </div>
    </div>
  );
}
`,

  "src/components/navy/pages/NavyCbtPage.jsx": `import React, { useState, useEffect, useMemo } from "react";
import { generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function NavyCbtPage() {
  const { selectedPost } = usePlatform();
  const questions = useMemo(() => generateLevelMcqs("navy", selectedPost, 1, 320).slice(0, 10), [selectedPost]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState({});
  const [secs, setSecs] = useState(600);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || secs <= 0) return;
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [done, secs]);

  return (
    <div className="cmd-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">PAK NAVY CBT Simulator ({selectedPost})</h2>
        <span className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 font-mono text-xs font-bold">
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>

      {!done ? (
        <div className="space-y-3">
          <p className="text-sm font-bold">Q{idx + 1}. {questions[idx]?.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {questions[idx]?.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAns((a) => ({ ...a, [idx]: i }))}
                className={\`p-2.5 rounded-xl text-left text-xs border cursor-pointer \${
                  ans[idx] === i ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold" : "bg-slate-950/80 border-slate-800"
                }\`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold disabled:opacity-40 cursor-pointer">Prev</button>
            {idx < questions.length - 1 ? (
              <button type="button" onClick={() => setIdx((i) => i + 1)} className="px-3.5 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-extrabold cursor-pointer">Next</button>
            ) : (
              <button type="button" onClick={() => setDone(true)} className="px-4 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-extrabold cursor-pointer">Submit CBT</button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-sky-500/40 space-y-2">
          <div className="text-sm font-extrabold text-sky-400">CBT Completed</div>
          <p className="text-xs text-slate-300">Attempted {Object.keys(ans).length} / {questions.length} questions.</p>
          <button type="button" onClick={() => { setDone(false); setAns({}); setIdx(0); setSecs(600); }} className="px-3.5 py-1.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-extrabold cursor-pointer">Restart</button>
        </div>
      )}
    </div>
  );
}
`,

  "src/components/airforce/AirForceCard.jsx": `import React from "react";
import { Plane } from "lucide-react";
import { FORCES_DATA } from "../../data/forcesData";
import { usePlatform } from "../../context/PlatformContext";

export default function AirForceCard() {
  const { goToForceLogin } = usePlatform();
  const f = FORCES_DATA.airforce;

  return (
    <div onClick={() => goToForceLogin("airforce")} className="cmd-card airforce-card p-5 flex flex-col justify-between cursor-pointer">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className={\`w-10 h-10 rounded-xl border flex items-center justify-center \${f.badgeClass}\`}>
            <Plane className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800/80 text-slate-300">
            {f.posts.length} Main Posts
          </span>
        </div>
        <h3 className={\`text-base font-extrabold px-2.5 py-1 rounded-md border inline-block \${f.textBoxClass}\`}>{f.name}</h3>
        <p className={\`text-xs mt-2 p-2 rounded-lg border \${f.textBoxClass}\`}>{f.subtitle}</p>
        <div className="mt-3 space-y-1.5 text-xs">
          {f.posts.slice(0, 3).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-1 border-b border-slate-800/70">
              <span>• {p.title}</span>
              <span className="text-amber-300 font-semibold">{p.status}</span>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className={\`mt-4 w-full py-2.5 px-3 rounded-lg text-xs font-extrabold cursor-pointer transition \${f.btnClass}\`}>
        Select PAK AIR FORCE &amp; Login →
      </button>
    </div>
  );
}
`,

  "src/components/airforce/pages/AirForceLoginPage.jsx": `import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FORCES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function AirForceLoginPage() {
  const { completeLogin, setActiveRoute, progressMap, cadetName, cadetEmail } = usePlatform();
  const f = FORCES_DATA.airforce;
  const [postTitle, setPostTitle] = useState(f.posts[0].title);
  const [name, setName] = useState(cadetName);
  const [email, setEmail] = useState(cadetEmail);
  const startLvl = progressMap[\`airforce-\${postTitle}\`]?.unlockedLevel || 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    completeLogin({ forceId: "airforce", postTitle, name, email });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div
        className="min-h-[280px] p-7 flex flex-col justify-between text-white"
        style={{
          backgroundImage: \`linear-gradient(180deg, rgba(5,8,13,0.45), rgba(5,8,13,0.92)), url("\${f.image}")\`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className={\`w-fit text-xs font-extrabold px-3 py-1 rounded-full border \${f.badgeClass}\`}>{f.name}</span>
        <div>
          <h2 className="text-2xl font-extrabold">{f.name} Login</h2>
          <p className="text-xs text-slate-300 mt-1">{f.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 bg-slate-900/95 text-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">Air Force Post &amp; Cadet Login</h3>
          <button type="button" onClick={() => setActiveRoute("home")} className="text-xs text-amber-300 flex items-center gap-1 cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </button>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Select PAK AIR FORCE Post</label>
          <select value={postTitle} onChange={(e) => setPostTitle(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs">
            {f.posts.map((p) => (
              <option key={p.id} value={p.title}>{p.title} ({p.qual})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Cadet Name</label>
          <input type="text" required placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Email</label>
          <input type="email" required placeholder="cadet@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs" />
        </div>
        <button type="submit" className={\`w-full py-2.5 rounded-xl font-extrabold text-xs cursor-pointer \${f.btnClass}\`}>
          Enter {postTitle} (Start Level {startLvl})
        </button>
      </form>
    </div>
  );
}
`,

  "src/components/airforce/pages/AirForceLevelsPage.jsx": `import React, { useState, useMemo } from "react";
import { Lock, Unlock } from "lucide-react";
import { FORCES_DATA, generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

const LEVELS = [1, 2, 3, 4, 5];

export default function AirForceLevelsPage() {
  const { selectedPost, currentProgress, recordLevelResult, setActiveRoute } = usePlatform();
  const f = FORCES_DATA.airforce;

  const [level, setLevel] = useState(currentProgress.unlockedLevel || 1);
  const [cat, setCat] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const [showTicked, setShowTicked] = useState(true);

  const mcqs = useMemo(() => generateLevelMcqs("airforce", selectedPost, level, 320), [selectedPost, level]);
  const filtered = useMemo(() => (cat === "All" ? mcqs : mcqs.filter((q) => q.category === cat)), [mcqs, cat]);

  const PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const slice = filtered.slice(pageIdx * PER_PAGE, pageIdx * PER_PAGE + PER_PAGE);

  const onLevelPick = (lvl) => {
    if (lvl > currentProgress.unlockedLevel) {
      alert(\`Level \${lvl} locked hai! Pehle Level \${currentProgress.unlockedLevel} pass karein.\`);
      return;
    }
    setLevel(lvl);
    setPageIdx(0);
  };

  const onFinishLevel = () => {
    const sample = 20;
    let right = 0;
    for (let i = 0; i < sample; i++) {
      if (picked[mcqs[i].id] === mcqs[i].correctAnswer) right++;
    }
    const pct = Math.round((right / sample) * 100);
    const passed = recordLevelResult("airforce", selectedPost, level, pct);
    alert(
      passed
        ? \`Air Force Level \${level} Score: \${pct}% - Pass! Agla level unlock aur save ho gaya.\`
        : \`Air Force Level \${level} Score: \${pct}% - Next level unlock karne ke liye kam az kam 60% zaroori hai.\`
    );
    if (passed && level < 5) {
      setLevel(level + 1);
      setPageIdx(0);
    }
  };

  return (
    <div className="space-y-5">
      <div className="cmd-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className={\`text-xs font-bold px-2.5 py-0.5 rounded-full border \${f.badgeClass}\`}>{f.name} • {selectedPost}</span>
          <h2 className="text-xl font-extrabold mt-2">Air Force 5-Level Prep ({mcqs.length} MCQs / Level)</h2>
          <p className="text-xs text-slate-400">Unlocked Level: <strong>Level {currentProgress.unlockedLevel}</strong></p>
        </div>
        <button type="button" onClick={() => setActiveRoute("dashboard")} className="px-3.5 py-2 rounded-lg bg-amber-400 text-slate-950 font-extrabold text-xs cursor-pointer">
          Progress Dashboard
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {LEVELS.map((lvl) => {
          const unlocked = lvl <= currentProgress.unlockedLevel;
          const done = currentProgress.completedLevels.includes(lvl);
          return (
            <button
              key={lvl}
              type="button"
              onClick={() => onLevelPick(lvl)}
              className={\`p-3.5 rounded-xl border text-left cursor-pointer \${
                level === lvl
                  ? "bg-amber-400 text-slate-950 border-amber-300 font-extrabold"
                  : unlocked
                  ? "bg-slate-900 text-white border-amber-400/35"
                  : "bg-slate-950 text-slate-500 border-slate-800 opacity-75"
              }\`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Level {lvl}</span>
                {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5 text-red-400" />}
              </div>
              <div className="text-[11px] mt-1">{done ? \`Passed (\${currentProgress.scores[lvl] || 75}%)\` : unlocked ? "Unlocked" : "Locked"}</div>
            </button>
          );
        })}
      </div>

      <div className="cmd-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {["All", "Verbal", "Non-Verbal", "Physics", "Math", "Chemistry", "English"].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCat(c); setPageIdx(0); }}
                className={\`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer \${cat === c ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-slate-200"}\`}
              >
                {c}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setShowTicked((s) => !s)} className="px-3 py-1 rounded-lg text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40 cursor-pointer">
            {showTicked ? "Hide Ticked" : "Show Ticked"}
          </button>
        </div>

        <div className="space-y-2.5">
          {slice.map((q) => (
            <div key={q.id} className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-white">
                <span className="text-amber-300 mr-1.5">Q{q.number}.</span>{q.question}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, idx) => {
                  const isTicked = showTicked && idx === q.correctAnswer;
                  const isPicked = picked[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [q.id]: idx }))}
                      className={\`p-2 rounded-lg text-left text-xs border flex items-center justify-between cursor-pointer \${
                        isTicked
                          ? "bg-amber-400/20 border-amber-300 text-amber-200 font-bold"
                          : isPicked
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                          : "bg-slate-900 border-slate-800 text-slate-300"
                      }\`}
                    >
                      <span><strong>{String.fromCharCode(65 + idx)}.</strong> {opt}</span>
                      {isTicked && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-extrabold">✓ Tick</span>}
                    </button>
                  );
                })}
              </div>
              {showTicked && (
                <p className="text-[11px] text-amber-300">
                  <strong>Ticked Answer:</strong> {String.fromCharCode(65 + q.correctAnswer)} - {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <button type="button" disabled={pageIdx === 0} onClick={() => setPageIdx((p) => Math.max(0, p - 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">← Prev</button>
            <span>Page {pageIdx + 1} / {totalPages}</span>
            <button type="button" disabled={pageIdx >= totalPages - 1} onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white font-bold disabled:opacity-40 cursor-pointer">Next →</button>
          </div>
          <button type="button" onClick={onFinishLevel} className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold cursor-pointer">
            Complete Level {level} &amp; Unlock Next
          </button>
        </div>
      </div>
    </div>
  );
}
`,

  "src/components/airforce/pages/AirForceCbtPage.jsx": `import React, { useState, useEffect, useMemo } from "react";
import { generateLevelMcqs } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function AirForceCbtPage() {
  const { selectedPost } = usePlatform();
  const questions = useMemo(() => generateLevelMcqs("airforce", selectedPost, 1, 320).slice(0, 10), [selectedPost]);
  const [idx, setIdx] = useState(0);
  const [ans, setAns] = useState({});
  const [secs, setSecs] = useState(600);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || secs <= 0) return;
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [done, secs]);

  return (
    <div className="cmd-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-extrabold">PAK AIR FORCE CBT Simulator ({selectedPost})</h2>
        <span className="px-3 py-1 rounded-lg bg-red-500/20 text-red-300 font-mono text-xs font-bold">
          {Math.floor(secs / 60)}:{String(secs % 60).padStart(2, "0")}
        </span>
      </div>

      {!done ? (
        <div className="space-y-3">
          <p className="text-sm font-bold">Q{idx + 1}. {questions[idx]?.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {questions[idx]?.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setAns((a) => ({ ...a, [idx]: i }))}
                className={\`p-2.5 rounded-xl text-left text-xs border cursor-pointer \${
                  ans[idx] === i ? "bg-amber-400/20 border-amber-300 text-amber-200 font-bold" : "bg-slate-950/80 border-slate-800"
                }\`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
          <div className="flex justify-between pt-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx((i) => Math.max(0, i - 1))} className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-xs font-bold disabled:opacity-40 cursor-pointer">Prev</button>
            {idx < questions.length - 1 ? (
              <button type="button" onClick={() => setIdx((i) => i + 1)} className="px-3.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer">Next</button>
            ) : (
              <button type="button" onClick={() => setDone(true)} className="px-4 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer">Submit CBT</button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-slate-950/80 border border-amber-400/40 space-y-2">
          <div className="text-sm font-extrabold text-amber-300">CBT Completed</div>
          <p className="text-xs text-slate-300">Attempted {Object.keys(ans).length} / {questions.length} questions.</p>
          <button type="button" onClick={() => { setDone(false); setAns({}); setIdx(0); setSecs(600); }} className="px-3.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer">Restart</button>
        </div>
      )}
    </div>
  );
}
`,

  "src/App.jsx": `import React from "react";
import { Briefcase, Clock, Layers, Activity } from "lucide-react";
import "./App.css";
import { PlatformProvider, usePlatform } from "./context/PlatformContext";
import Navbar from "./components/navbar/Navbar";
import DashboardPage from "./components/navbar/pages/DashboardPage";
import VacanciesPage from "./components/navbar/pages/VacanciesPage";
import PhysicalMedicalPage from "./components/navbar/pages/PhysicalMedicalPage";
import GuidanceShortsPage from "./components/navbar/pages/GuidanceShortsPage";

import ArmyCard from "./components/army/ArmyCard";
import ArmyLoginPage from "./components/army/pages/ArmyLoginPage";
import ArmyLevelsPage from "./components/army/pages/ArmyLevelsPage";
import ArmyCbtPage from "./components/army/pages/ArmyCbtPage";

import NavyCard from "./components/navy/NavyCard";
import NavyLoginPage from "./components/navy/pages/NavyLoginPage";
import NavyLevelsPage from "./components/navy/pages/NavyLevelsPage";
import NavyCbtPage from "./components/navy/pages/NavyCbtPage";

import AirForceCard from "./components/airforce/AirForceCard";
import AirForceLoginPage from "./components/airforce/pages/AirForceLoginPage";
import AirForceLevelsPage from "./components/airforce/pages/AirForceLevelsPage";
import AirForceCbtPage from "./components/airforce/pages/AirForceCbtPage";

function PlatformShell() {
  const { activeRoute, setActiveRoute, selectedForce, bmi, fiveMinNotice, isLoggedIn } = usePlatform();

  const renderLoginView = () => {
    if (selectedForce === "navy") return <NavyLoginPage />;
    if (selectedForce === "airforce") return <AirForceLoginPage />;
    return <ArmyLoginPage />;
  };

  const renderLevelsView = () => {
    if (selectedForce === "navy") return <NavyLevelsPage />;
    if (selectedForce === "airforce") return <AirForceLevelsPage />;
    return <ArmyLevelsPage />;
  };

  const renderCbtView = () => {
    if (selectedForce === "navy") return <NavyCbtPage />;
    if (selectedForce === "airforce") return <AirForceCbtPage />;
    return <ArmyCbtPage />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8 space-y-8">
        {activeRoute === "home" && (
          <>
            <div className="text-center space-y-2.5 max-w-2xl mx-auto">
              <div className="inline-block text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                TEST CENTER &amp; INITIAL PREP PLATFORM
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Select Your Force &amp; Launch Your <span className="text-emerald-400">Command Career</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Aage barhne ke liye kisi bhi force card par click karein - login ke baad post select karein, 5 levels unlock karein aur 300-350 MCQs/level practice karein.
                {fiveMinNotice && !isLoggedIn && (
                  <span className="text-amber-300 font-semibold ml-1">(5 minutes complete - ab Cadet Login open kar lein!)</span>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <ArmyCard />
              <NavyCard />
              <AirForceCard />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div onClick={() => setActiveRoute("vacancies")} className="cmd-card p-4 cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-emerald-400" /> Live Vacancy Radar</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Active</span>
                  </div>
                  <p className="text-xs text-slate-400">Latest PMA, PN Cadet &amp; GD Pilot batches.</p>
                </div>
                <div className="mt-3 text-[11px] font-bold text-emerald-400 flex items-center justify-end gap-1">
                  <span>Open</span><span className="feature-arrow">→</span>
                </div>
              </div>

              <div onClick={() => setActiveRoute("cbt")} className="cmd-card p-4 cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-sky-400" /> Real CBT Simulator</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">Timed</span>
                  </div>
                  <p className="text-xs text-slate-400">Verbal, Non-Verbal &amp; Academic CBT exam.</p>
                </div>
                <div className="mt-3 text-[11px] font-bold text-sky-400 flex items-center justify-end gap-1">
                  <span>Start</span><span className="feature-arrow">→</span>
                </div>
              </div>

              <div onClick={() => setActiveRoute("levels")} className="cmd-card p-4 cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-amber-300" /> 5-Level MCQ Bank</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-400/20 text-amber-300">320/Lvl</span>
                  </div>
                  <p className="text-xs text-slate-400">Locked progression with saved level score.</p>
                </div>
                <div className="mt-3 text-[11px] font-bold text-amber-300 flex items-center justify-end gap-1">
                  <span>Practice</span><span className="feature-arrow">→</span>
                </div>
              </div>

              <div onClick={() => setActiveRoute("medical")} className="cmd-card p-4 cursor-pointer flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-emerald-400" /> Physical &amp; BMI Lab</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">BMI {bmi}</span>
                  </div>
                  <p className="text-xs text-slate-400">Height/Weight BMI &amp; medical fitness check.</p>
                </div>
                <div className="mt-3 text-[11px] font-bold text-emerald-400 flex items-center justify-end gap-1">
                  <span>Check</span><span className="feature-arrow">→</span>
                </div>
              </div>
            </div>
          </>
        )}

        {activeRoute === "dashboard" && <DashboardPage />}
        {activeRoute === "vacancies" && <VacanciesPage />}
        {activeRoute === "medical" && <PhysicalMedicalPage />}
        {activeRoute === "video" && <GuidanceShortsPage />}
        {activeRoute === "login" && renderLoginView()}
        {activeRoute === "levels" && renderLevelsView()}
        {activeRoute === "cbt" && renderCbtView()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <PlatformProvider>
      <PlatformShell />
    </PlatformProvider>
  );
}
`,
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.resolve(filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

console.log("All project files created successfully!");