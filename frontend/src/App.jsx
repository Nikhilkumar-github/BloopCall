import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import NotificationPage from "./pages/NotificationPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import Layout from "./components/Layout.jsx"; // ✅ ADD THIS

import { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./lib/axios.js";

const App = () => {
  const { data: authData, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const res = await axiosInstance.get("/auth/me");
      return res.data;
    },
    retry: false,
  });

  const authUser = authData?.user;

  // 🔥 LOADER
  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="h-screen" data-theme="night">
        <Toaster position="top-center" />

        <Routes>

          {/* 🔥 PROTECTED WITH LAYOUT */}
          <Route
            path="/"
            element={
              authUser ? (
                authUser.isOnboarded ? (
                  <Layout showSidebar={true}>
                    <HomePage />
                  </Layout>
                ) : (
                  <Navigate to="/onboarding" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* CHAT */}
          <Route
            path="/chat/:id"
            element={
              authUser ? (
                authUser.isOnboarded ? (
                  <Layout showSidebar={true}>
                    <ChatPage />
                  </Layout>
                ) : (
                  <Navigate to="/onboarding" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* CALL (NO SIDEBAR) */}
          <Route
            path="/call/:id"
            element={
              authUser ? (
                authUser.isOnboarded ? (
                  <CallPage />
                ) : (
                  <Navigate to="/onboarding" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* NOTIFICATIONS */}
          <Route
            path="/notifications"
            element={
              authUser ? (
                authUser.isOnboarded ? (
                  <Layout showSidebar={true}>
                    <NotificationPage />
                  </Layout>
                ) : (
                  <Navigate to="/onboarding" />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* SIGNUP */}
          <Route
            path="/signup"
            element={
              !authUser ? (
                <SignUpPage />
              ) : (
                <Navigate to={authUser.isOnboarded ? "/" : "/onboarding"} />
              )
            }
          />

          {/* LOGIN */}
          <Route
            path="/login"
            element={
              !authUser ? (
                <LoginPage />
              ) : (
                <Navigate to={authUser.isOnboarded ? "/" : "/onboarding"} />
              )
            }
          />

          {/* ONBOARDING */}
          <Route
            path="/onboarding"
            element={
              authUser ? (
                authUser.isOnboarded ? (
                  <Navigate to="/" />
                ) : (
                  <Onboarding />
                )
              ) : (
                <Navigate to="/login" />
              )
            }
          />

        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;