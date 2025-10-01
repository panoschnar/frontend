"use client";

import React, { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  role: "USER" | "ADMIN";
  createdAt?: Date;
  updatedAt?: Date;
  metrics?: any[];
  preferences?: any;
  goals?: any[];
  dietPlans?: any[];
  completedOnboarding?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const login = async (email: string, password: string) => {
    setLoading(true);
    // TODO: replace with real API call
    const fakeUser: User = {
      id: "1",
      name: "Panos Chnarakis",
      email,
      role: "ADMIN",
      completedOnboarding: true,
      metrics: [],
      goals: [],
    };
    // setUser(fakeUser);
    setUser(null);
    setLoading(false);
    // router.push(fakeUser.completedOnboarding ? "/dashboard" : "/onboarding");
  };
console.log(user)
  const register = async (email: string, password: string, name?: string) => {
    setLoading(true);
    const fakeUser: User = {
      id: "2",
      name: name || "New User",
      email,
      role: "USER",
      completedOnboarding: false,
      metrics: [],
      goals: [],
    };
    setUser(fakeUser);
    setLoading(false);
    router.push("/onboarding");
  };

  const logout = () => {
    setUser(null);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
