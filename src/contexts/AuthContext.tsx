"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check localStorage on mount
    const storedUser = localStorage.getItem("oa_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("oa_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("oa_users") || "[]");
    const foundUser = users.find((u: any) => u.email === email);

    if (!foundUser) {
      return { success: false, error: "Бүртгэл олдсонгүй" };
    }

    if (foundUser.password !== password) {
      return { success: false, error: "Нууц үг буруу байна" };
    }

    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
    };

    setUser(userData);
    localStorage.setItem("oa_user", JSON.stringify(userData));
    return { success: true };
  };

  const signup = async (name: string, email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Get existing users
    const users = JSON.parse(localStorage.getItem("oa_users") || "[]");

    // Check if email already exists
    if (users.some((u: any) => u.email === email)) {
      return { success: false, error: "Энэ имэйлээр бүртгэл байна" };
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem("oa_users", JSON.stringify(users));

    const userData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    setUser(userData);
    localStorage.setItem("oa_user", JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("oa_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
