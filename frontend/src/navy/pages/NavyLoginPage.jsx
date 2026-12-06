import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { FORCES_DATA } from "../../../data/forcesData";
import { usePlatform } from "../../../context/PlatformContext";

export default function NavyLoginPage() {
  const { completeLogin, setActiveRoute, progressMap, cadetName, cadetEmail } = usePlatform();
  const f = FORCES_DATA.navy;
  const [postTitle, setPostTitle] = useState(f.posts[0].title);
  const [name, setName] = useState(cadetName);
  const [email, setEmail] = useState(cadetEmail);

  const savedProg = progressMap[`navy-${postTitle}`];
  const startLvl = savedProg?.unlockedLevel || 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    completeLogin({ forceId: "navy", postTitle, name, email });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div
        className="min-h-[280px] p-7 flex flex-col justify-between text-white"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(5,8,13,0.45), rgba(5,8,13,0.92)), url("${f.image}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className={`w-fit text-xs font-extrabold px-3 py-1 rounded-full border ${f.badgeClass}`}>
          {f.name}
        </span>
        <div>
          <h2 className="text-2xl font-extrabold">{f.name} Login</h2>
          <p className="text-xs text-slate-300 mt-1">{f.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4 bg-slate-900/95 text-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold">Navy Post &amp; Cadet Login</h3>
          <button
            type="button"
            onClick={() => setActiveRoute("home")}
            className="text-xs text-sky-400 flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Select PAK NAVY Post</label>
          <select
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs"
          >
            {f.posts.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title} ({p.qual})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Cadet Name</label>
          <input
            type="text"
            required
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Email</label>
          <input
            type="email"
            required
            placeholder="cadet@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs"
          />
        </div>

        <button
          type="submit"
          className={`w-full py-2.5 rounded-xl font-extrabold text-xs cursor-pointer ${f.btnClass}`}
        >
          Enter {postTitle} (Start Level {startLvl})
        </button>
      </form>
    </div>
  );
}