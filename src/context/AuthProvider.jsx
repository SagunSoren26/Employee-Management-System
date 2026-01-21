import React, { createContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState({
    employees: [],
    admin: [],
  });

  useEffect(() => {
  let data = getLocalStorage()

 
  if (
    !localStorage.getItem("employees") ||
    !localStorage.getItem("admin")
  ) {
    setLocalStorage()
    data = getLocalStorage()
  }

  setUserData({
    employees: Array.isArray(data.employees) ? data.employees : [],
    admin: Array.isArray(data.admin) ? data.admin : []
  })
}, [])


  return (
    <AuthContext.Provider value={{ userData, setUserData }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

