"use client";

import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext(null);
// Decode JWT manually
function decodeJWT(token) {
  try {
    const payload = token.split(".")[1]; // get middle part
    const decoded = atob(payload); // decode base64
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Restore user from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      const decoded = decodeJWT(token);
      if (decoded && Date.now() < decoded.exp * 1000) {
        setUser(JSON.parse(userData));
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }, []);



  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};


export const useUser = () => useContext(UserContext);
