import React, { createContext, useContext, useState, useEffect } from "react";
import { FORCES_DATA } from "../data/forcesData";

const PlatformContext = createContext(null);
const PROGRESS_STORAGE_KEY = "pakforces_cadet_progress_v1";

function loadSavedProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function PlatformProvider({ children }) {
  // Starts in clean white/light theme as requested; toggles to dark-mode on click
  const [darkMode, setDarkMode] = useState(false);

  // Routes: home | dashboard | vacancies | levels | cbt | medical | video | login | progress
  const [activeRoute, setActiveRoute] = useState("home");

  const [selectedForce, setSelectedForce] = useState("army");
  const [selectedPost, setSelectedPost] = useState("PMA Long Course");
  const [cadetName, setCadetName] = useState("");
  const [cadetEmail, setCadetEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [showFiveMinModal, setShowFiveMinModal] = useState(false);

  // Saved per `${forceId}-${postTitle}`: { unlockedLevel, completedLevels, scores, lastAttempt }
  const [progressMap, setProgressMap] = useState(loadSavedProgress);

  // Latest completed session summary for the Progress Page
  const [latestProgressReport, setLatestProgressReport] = useState(null);

  // Physical & Medical BMI state
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(68);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore storage quota errors
    }
  }, [progressMap]);

  const forceConfig = FORCES_DATA[selectedForce] || FORCES_DATA.army;
  const postDetails =
    forceConfig.posts.find((p) => p.title === selectedPost) || forceConfig.posts[0];

  const progressKey = `${selectedForce}-${selectedPost}`;
  const currentProgress = progressMap[progressKey] || {
    unlockedLevel: 1,
    completedLevels: [],
    scores: {},
    lastAttempt: null,
  };

  const openForceLogin = (forceId) => {
    const f = FORCES_DATA[forceId] || FORCES_DATA.army;
    setSelectedForce(forceId);
    setSelectedPost(f.posts[0].title);
    setShowFiveMinModal(false);
    setActiveRoute("login");
  };

  const loginCadet = ({ forceId, postTitle, name, email }) => {
    const cleanName = name.trim();
    const key = `${forceId}-${postTitle}`;
    const savedForPost = progressMap[key];
    const nextStartLevel = savedForPost?.unlockedLevel || 1;

    setSelectedForce(forceId);
    setSelectedPost(postTitle);
    setCadetName(cleanName);
    setCadetEmail(email.trim());
    setIsLoggedIn(true);
    setShowFiveMinModal(false);
    setActiveRoute("levels");

    return nextStartLevel;
  };

  // Evaluates session and unlocks next level only when percentage >= 60%
  const submitLevelSession = ({ forceId, postTitle, level, scorePct, attempted, totalCount }) => {
    const key = `${forceId}-${postTitle}`;
    const passed = scorePct >= 60;

    setProgressMap((prev) => {
      const existing = prev[key] || {
        unlockedLevel: 1,
        completedLevels: [],
        scores: {},
        lastAttempt: null,
      };

      const prevBest = existing.scores[level] || 0;
      const bestScore = Math.max(prevBest, scorePct);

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
          scores: { ...existing.scores, [level]: bestScore },
          lastAttempt: {
            level,
            scorePct,
            passed,
            unlockedLevel: nextUnlocked,
          },
        },
      };
    });

    const nextUnlockedAfter = passed
      ? Math.min(5, Math.max(currentProgress.unlockedLevel, level + 1))
      : currentProgress.unlockedLevel;

    const report = {
      forceId,
      forceName: (FORCES_DATA[forceId] || FORCES_DATA.army).name,
      postTitle,
      level,
      scorePct,
      attempted,
      totalCount,
      passed,
      unlockedLevel: nextUnlockedAfter,
    };

    setLatestProgressReport(report);
    setActiveRoute("progress");
    return report;
  };

  const bmi = Number((weightKg / Math.pow(heightCm / 100, 2)).toFixed(1));
  const bmiStatus =
    bmi < 18.5 ? "Underweight" : bmi > 25 ? "Overweight" : "Standard Fit";

  return (
    <PlatformContext.Provider
      value={{
        darkMode,
        setDarkMode,
        activeRoute,
        setActiveRoute,
        selectedForce,
        setSelectedForce,
        selectedPost,
        setSelectedPost,
        postDetails,
        cadetName,
        cadetEmail,
        isLoggedIn,
        showFiveMinModal,
        setShowFiveMinModal,
        forceConfig,
        currentProgress,
        progressMap,
        latestProgressReport,
        openForceLogin,
        loginCadet,
        submitLevelSession,
        heightCm,
        setHeightCm,
        weightKg,
        setWeightKg,
        bmi,
        bmiStatus,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform() {
  return useContext(PlatformContext);
}