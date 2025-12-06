import React, { createContext, useState, useEffect } from "react";
import { decodeJwt } from "jose";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("sm_token");
    if (token) {
      try {
        const decoded = decodeJwt(token);
        return { id: decoded.id, role: decoded.role };
      } catch (e) {
        localStorage.removeItem("sm_token");
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      // Token is already stored
    } else {
      localStorage.removeItem("sm_token");
    }
  }, [user]);

  const login = async (email, password) => {
    const response = await fetch("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || "Login failed");
    }

    const data = await response.json();
    const token = data.access_token;
    localStorage.setItem("sm_token", token);
    const decoded = decodeJwt(token);
    const u = { id: decoded.id, role: decoded.role };
    setUser(u);
    return u;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("sm_token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
