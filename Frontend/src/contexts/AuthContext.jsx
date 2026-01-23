import React, { createContext, useState, useContext, useEffect } from "react";
import { authService } from "../utils/auth";

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Check logged-in user on app load
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  // 🔐 LOGIN
  const signIn = async (email, password) => {
    try {
      const user = await authService.signIn(email, password);
      if (user.login) {
        setUser(user);
      }
      return { success: user.login };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // 📝 SIGNUP
  const signUp = async (email, password, name) => {
    try {
      const user = await authService.signUp(email, password, name);
      setUser(user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // 🚪 LOGOUT
  const signOut = () => {
    authService.signOut();
    setUser(null);
  };

  // 📩 SEND OTP (FORGOT PASSWORD)
  // const sendOtp = async (email) => {
  //   try {
  //     await authService.sendOtp(email);
  //     return { success: true };
  //   } catch (error) {
  //     return { success: false, error: error.message };
  //   }
  // };

  // 🔁 RESET PASSWORD
  // const resetPassword = async (email, otp, newPassword) => {
  //   try {
  //     await authService.resetPassword(email, otp, newPassword);
  //     return { success: true };
  //   } catch (error) {
  //     return { success: false, error: error.message };
  //   }
  // };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
    // sendOtp,
    // resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
