import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface UserProfile {
  name: string;
  role: string;
  avatar: string;
  connections: number;
  projects: number;
  bio: string;
  email: string;
  isPro: boolean;
  tier: 'starter' | 'pro' | 'recruiter';
}

interface AuthContextProps {
  user: UserProfile | null;
  login: (name: string, role: string, bio: string, email: string, tier?: 'starter' | 'pro' | 'recruiter') => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextProps>({
  user: null,
  login: () => {},
  logout: () => {},
  updateUser: () => {}
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('film_forge_user') : null;
    return stored ? JSON.parse(stored) : null;
  });

  const login = (name: string, role: string, bio: string, email: string, tier: 'starter' | 'pro' | 'recruiter' = 'starter') => {
    const newUser: UserProfile = {
      name,
      role,
      avatar: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(name)}`,
      connections: Math.floor(Math.random() * 200) + 10,
      projects: Math.floor(Math.random() * 10) + 1,
      bio: bio || 'Film enthusiast and creator.',
      email,
      isPro: tier !== 'starter',
      tier
    };
    setUser(newUser);
    localStorage.setItem('film_forge_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('film_forge_user');
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('film_forge_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
