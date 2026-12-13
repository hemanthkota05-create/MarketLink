
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Truck, LogOut, User } from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Truck size={25} />
        MarketLink
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {user ? (
          <>
            <Link
              to={
                user.role === "TRADER"
                  ? "/trader"
                  : user.role === "PARTNER"
                  ? "/partner"
                  : "/admin"
              }
            >
              Dashboard
            </Link>

            <span className="nav-user">
              <User size={16} />
              {user.name || user.full_name || user.email}
            </span>

            <button onClick={handleLogout} className="nav-button">
              <LogOut size={16} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="nav-register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
