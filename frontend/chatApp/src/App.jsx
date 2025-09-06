import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route,Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/ProfilePage";
import "./index.css";
import { useAuthStore } from "./store/useAuthStore";
import {Loader} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useThemeStore } from "./store/useThemeStore";

const App = () => {
  const { authUser, isCheckingAuth, checkAuth,onlineUsers } = useAuthStore();
  const {theme}=useThemeStore();

  console.log({ onlineUsers });
// Check if the user is authenticated when the app loads
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

   useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  console.log({ authUser });
  if (isCheckingAuth && !authUser) {
    return <div className="flex justify-center items-center h-screen">
      <Loader className="size-10 animate-spin"></Loader>
    </div>;
  }

  return (
    <div data-theme={theme} className="min-h-screen bg-base-200">
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={authUser ? <HomePage />:<Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ?<LoginPage />:<Navigate to="/" />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
      </Routes>

    <Toaster/>

    </div>
  );
};

export default App;
