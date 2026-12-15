
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import TraderDashboard from "./pages/trader/TraderDashboard";
import CreateRequest from "./pages/trader/CreateRequest";
import MyRequests from "./pages/trader/MyRequests";

import PartnerDashboard from "./pages/partner/PartnerDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Trader Dashboard */}
          <Route
            path="/trader"
            element={
              <ProtectedRoute role="TRADER">
                <TraderDashboard />
              </ProtectedRoute>
            }
          />

          {/* Create Delivery Request */}
          <Route
            path="/trader/create-request"
            element={
              <ProtectedRoute role="TRADER">
                <CreateRequest />
              </ProtectedRoute>
            }
          />

          {/* My Delivery Requests */}
          <Route
            path="/trader/requests"
            element={
              <ProtectedRoute role="TRADER">
                <MyRequests />
              </ProtectedRoute>
            }
          />

          {/* Partner Dashboard */}
          <Route
            path="/partner"
            element={
              <ProtectedRoute role="PARTNER">
                <PartnerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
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
