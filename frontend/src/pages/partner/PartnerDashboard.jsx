import React from "react";
import { Link } from "react-router-dom";

function PartnerDashboard() {
  return (
    <div className="dashboard">
      <h1>Delivery Partner Dashboard</h1>
      <p>Manage your transportation activities.</p>

      <div className="dashboard-grid">
        <Link to="/partner/requests" className="dashboard-card">
          <h2>Available Requests</h2>
          <p>Find traders who need transportation.</p>
        </Link>

        <Link to="/partner/quotations" className="dashboard-card">
          <h2>My Quotations</h2>
          <p>Manage submitted quotations.</p>
        </Link>

        <Link to="/partner/deliveries" className="dashboard-card">
          <h2>My Deliveries</h2>
          <p>Update delivery progress.</p>
        </Link>
      </div>
    </div>
  );
}

export default PartnerDashboard;