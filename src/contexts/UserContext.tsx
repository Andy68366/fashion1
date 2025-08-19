"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  favoriteArticles: string[];
  readingHistory: string[];
  joinedDate: string;
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  addToFavorites: (articleId: string) => void;
  removeFromFavorites: (articleId: string) => void;
  isFavorited: (articleId: string) => boolean;
  addToHistory: (articleId: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 从 localStorage 加载用户数据
  useEffect(() => {
    const savedUser = localStorage.getItem("whowhatwear_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user data:", error);
        localStorage.removeItem("whowhatwear_user");
      }
    }
    setIsLoading(false);
  }, []);

  // 保存用户数据到 localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("whowhatwear_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("whowhatwear_user");
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 简单的演示登录逻辑
    if (email && password.length >= 6) {
      const savedUsers = JSON.parse(localStorage.getItem("whowhatwear_users") || "{}");
      const userData = savedUsers[email];

      if (userData && userData.password === password) {
        const { password: _, ...userWithoutPassword } = userData;
        setUser(userWithoutPassword);
        return true;
      }
    }
    return false;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      const savedUsers = JSON.parse(localStorage.getItem("whowhatwear_users") || "{}");

      // 检查用户是否已存在
      if (savedUsers[email]) {
        return false;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        favoriteArticles: [],
        readingHistory: [],
        joinedDate: new Date().toISOString(),
      };

      // 保存用户到 "数据库"
      savedUsers[email] = { ...newUser, password };
      localStorage.setItem("whowhatwear_users", JSON.stringify(savedUsers));

      // 登录用户
      setUser(newUser);
      return true;
    } catch (error) {
      console.error("Registration error:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);

      // 同时更新 "数据库" 中的用户信息
      const savedUsers = JSON.parse(localStorage.getItem("whowhatwear_users") || "{}");
      if (savedUsers[user.email]) {
        savedUsers[user.email] = { ...savedUsers[user.email], ...updates };
        localStorage.setItem("whowhatwear_users", JSON.stringify(savedUsers));
      }
    }
  };

  const addToFavorites = (articleId: string) => {
    if (user && !user.favoriteArticles.includes(articleId)) {
      updateProfile({
        favoriteArticles: [...user.favoriteArticles, articleId]
      });
    }
  };

  const removeFromFavorites = (articleId: string) => {
    if (user) {
      updateProfile({
        favoriteArticles: user.favoriteArticles.filter(id => id !== articleId)
      });
    }
  };

  const isFavorited = (articleId: string): boolean => {
    return user ? user.favoriteArticles.includes(articleId) : false;
  };

  const addToHistory = (articleId: string) => {
    if (user) {
      const newHistory = [articleId, ...user.readingHistory.filter(id => id !== articleId)].slice(0, 50);
      updateProfile({ readingHistory: newHistory });
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  const value: UserContextType = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
    addToFavorites,
    removeFromFavorites,
    isFavorited,
    addToHistory,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
