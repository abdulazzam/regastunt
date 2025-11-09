"use client";

import { createContext, useEffect, useState } from "react";

const initialValue = {
  token: "",
  userId: "",
  authLogin: (token: string, userId: string) => {},
  authLogout: () => {},
};

export const AuthContext = createContext(initialValue);

export const AuthContextProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [authValue, setAuthValue] = useState(initialValue);

  useEffect(() => {
    const token = localStorage.getItem("token") || "";
    const userId = localStorage.getItem("userId") || "";

    setAuthValue((prevVal) => ({
      ...prevVal,
      token: token,
      userId,
    }));
  }, []);

  const authLogin = (token: string, userId: string) => {
    setAuthValue((prevVal) => ({ ...prevVal, token, userId }));
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
  };
  const authLogout = () => {
    setAuthValue((prevVal) => ({ ...prevVal, token: "", userId: "" }));
  };

  return (
    <AuthContext.Provider value={{ ...authValue, authLogin, authLogout }}>
      {children}
    </AuthContext.Provider>
  );
};
