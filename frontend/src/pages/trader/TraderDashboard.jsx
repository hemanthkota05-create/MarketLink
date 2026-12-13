import React from "react";
import { Link } from "react-router-dom";

function TraderDashboard() {
  return (
    <div className="dashboard">
      <h1>Trader Dashboard</h1>
      <p>Welcome to your MarketLink trader account.</p>

      <div className="dashboard-grid">
        <Link to="/trader/create-request" className="dashboard-card">
          <h2>Create Delivery Request</h2>
          <p>Post goods that need transportation.</p>
        </Link>

        <Link to="/trader/requests" className="dashboard-card">
          <h2>My Requests</h2>
          <p>Manage your delivery requests.</p>
        </Link>

        <Link to="/trader/bookings" className="dashboard-card">
          <h2>My Bookings</h2>
          <p>View your confirmed deliveries.</p>
        </Link>
      </div>
    </div>
  );
}

export default TraderDashboard;