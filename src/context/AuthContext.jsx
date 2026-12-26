import { createContext, useState, useEffect } from "react";
import { api } from "../api/axiosClient";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true); // refresh-la check mudiyura varaikkum true

  useEffect(() => {
    api
      .get("/api/v1/admin/auth/login-me")
      .then(() => setIsLoggedIn(true))
      .catch(() => setIsLoggedIn(false))
      .finally(() => setChecking(false));
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, checking }}>
      {children}
    </AuthContext.Provider>
  );
};
