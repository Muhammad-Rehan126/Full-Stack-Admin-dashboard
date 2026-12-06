import React, { useState } from "react";
import { ArrowLeft, Plane } from "lucide-react";
import { FORCES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function AirForceLoginPage() {
  const { loginCadet, setActiveRoute, progressMap, cadetName, cadetEmail } = usePlatform();
  const f = FORCES_DATA.airforce;

  const [postTitle, setPostTitle] = useState(f.posts[0].title);
  const [name, setName] = useState(cadetName);
  const [email, setEmail] = useState(cadetEmail);

  const startLevel = progressMap[`airforce-${postTitle}`]?.unlockedLevel || 1;

  const handleLogin = (e) => {
    e.preventDefault();
    loginCadet({ forceId: "airforce", postTitle, name, email });
  };

  return (
    <div className="cmd-surface rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
      <div
        className="min-h-[300px] p-7 flex flex-col justify-between text-white relative"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(33, 21, 5, 0.55), rgba(33, 21, 5, 0.92)), url("${f.image}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-amber-400/25 border border-amber-300/50 flex items-center justify-center">
            <Plane className="w-4 h-4 text-amber-300" />
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
            {f.name}
          </span>
        </div>

        <div>
          <h2 className="text-2xl font-extrabold">{f.name} Cadet Portal</h2>
          <p className="text-xs text-slate-200 mt-1">{f.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">PAK AIR FORCE Login &amp; Post Selection</h3>
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Forces
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5">Select PAK AIR FORCE Post</label>
          <select
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs font-semibold"
          >
            {f.posts.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5">Cadet Full Name</label>
          <input
            type="text"
            required
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5">Email Address</label>
          <input
            type="email"
            required
            placeholder="cadet@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-black/35 border border-slate-300 dark:border-white/15 text-xs"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl font-extrabold text-xs bg-amber-400 hover:bg-amber-500 text-slate-950 cursor-pointer transition"
        >
          Login to {postTitle} (Start Level {startLevel}) →
        </button>
      </form>
    </div>
  );
}