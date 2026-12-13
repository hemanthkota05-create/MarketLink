import React from "react";

function AdminDashboard() {
  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <p>Manage the MarketLink platform.</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Users</h2>
          <p>Manage registered users.</p>
        </div>

        <div className="dashboard-card">
          <h2>Partner Verification</h2>
          <p>Review delivery partner accounts.</p>
        </div>

        <div className="dashboard-card">
          <h2>Complaints</h2>
          <p>Manage customer complaints.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;