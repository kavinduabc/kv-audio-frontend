import React, { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  // Initialize user from stored user JSON or decode token
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken) {
      setToken(storedToken);
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
        } catch {
          setUser(null);
        }
      } else {
        try {
          const decoded = jwtDecode(storedToken);
          setUser({
            firstname: decoded.firstName || "User",
            lastname: decoded.lastName || "",
            email: decoded.email,
            role: decoded.role || "customer",
            profilePicture: decoded.profilePicture || null,
            phoneNumber: decoded.phoneNumber || "",
          });
        } catch (e) {
          console.warn("Could not decode token:", e);
          setUser(null);
        }
      }
    } else {
      setUser(null);
      setToken(null);
    }
    setLoading(false);
  }, []);

  const login = (newToken, userData) => {
    localStorage.setItem("token", newToken);
    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    } else {
      try {
        const decoded = jwtDecode(newToken);
        const derivedUser = {
          firstname: decoded.firstName || "User",
          lastname: decoded.lastName || "",
          email: decoded.email,
          role: decoded.role || "customer",
          profilePicture: decoded.profilePicture || null,
          phoneNumber: decoded.phoneNumber || "",
        };
        localStorage.setItem("user", JSON.stringify(derivedUser));
        setUser(derivedUser);
      } catch {
        setUser(null);
      }
    }
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const updateUser = (newUserData) => {
    setUser(newUserData);
    localStorage.setItem("user", JSON.stringify(newUserData));
  };

  const isAdmin = user?.role === "admin";
  const isLoggedIn = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isLoggedIn,
        isAdmin,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
