"use client";

import React, { createContext, useContext, useState } from "react";

// Types
interface MetricsData {
  weight: string;
  height: string;
  age: string;
  gender: string;
  bodyFat?: string;
}

interface PreferencesData {
  dietType: string;
  allergies?: string[];
  dislikes?: string[];
  workoutStyle: string[];
}

interface GoalsData {
  targetWeight: string;
  goalType: string;
  weeklyChange?: string;
}

interface OnboardingContextType {
  metrics: MetricsData;
  setMetrics: (data: MetricsData) => void;
  preferences: PreferencesData;
  setPreferences: (data: PreferencesData) => void;
  goals: GoalsData;
  setGoals: (data: GoalsData) => void;
  reset: () => void;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [metrics, setMetrics] = useState<MetricsData>({
    weight: "",
    height: "",
    age: "",
    gender: "",
    bodyFat: "",
  });

  const [preferences, setPreferences] = useState<PreferencesData>({
    dietType: "",
    allergies: [],
    dislikes: [],
    workoutStyle: [],
  });

  const [goals, setGoals] = useState<GoalsData>({
    targetWeight: "",
    goalType: "",
    weeklyChange: "",
  });

  const reset = () => {
    setMetrics({ weight: "", height: "", age: "", gender: "", bodyFat: "" });
    setPreferences({
      dietType: "",
      allergies: [],
      dislikes: [],
      workoutStyle: [],
    });
    setGoals({ targetWeight: "", goalType: "", weeklyChange: "" });
  };

  return (
    <OnboardingContext.Provider value={{ metrics, setMetrics, preferences, setPreferences, goals, setGoals, reset }}>
      {children}
    </OnboardingContext.Provider>
  );
};

// Hook to use onboarding context
export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) throw new Error("useOnboarding must be used within OnboardingProvider");
  return context;
};
