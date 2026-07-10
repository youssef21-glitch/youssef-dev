import React, { createContext, useContext, useState, useCallback } from 'react';
import { storage } from '../storage/localStorage';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  changeCredentials: (newUser: string, newPass: string) => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
  changeCredentials: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setAuth] = useState(storage.isAuthenticated());

  const login = useCallback((username: string, password: string): boolean => {
    const admin = storage.getAdmin();
    if (username === admin.username && password === admin.password) {
      storage.setAuth(true);
      setAuth(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    storage.setAuth(false);
    setAuth(false);
  }, []);

  const changeCredentials = useCallback((newUser: string, newPass: string) => {
    storage.setAdmin({ username: newUser, password: newPass });
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, changeCredentials }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
