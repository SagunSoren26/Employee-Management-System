import React, { createContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/localStorage";

export const AuthContext = createContext({ employees: [], admin: [] });

const AuthProvider = ({ children }) => {
  //localStorage.clear();
  const [userData, setUserData] = useState({ employees: [], admin: [] });
  
  useEffect(() => {
    setLocalStorage()
    const data = getLocalStorage();
    
    if (data && data.employees && data.admin) {
      setUserData({ employees: data.employees, admin: data.admin });
    }
  }, []);
   
   
  return (
    <AuthContext.Provider value={userData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
