
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import TraderDashboard from "./pages/trader/TraderDashboard";
import PartnerDashboard from "./pages/partner/PartnerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/trader"
            element={
              <ProtectedRoute role="TRADER">
                <TraderDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/partner"
            element={
              <ProtectedRoute role="PARTNER">
                <PartnerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
