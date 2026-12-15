
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Package, Truck, CalendarDays, Plus, ArrowRight } from "lucide-react";
import api from "../../services/api";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await api.get("/delivery-requests/my-requests");
        setRequests(response.data.requests || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your delivery requests."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not specified";

    const datePart = String(date).split("T")[0];
    const [year, month, day] = datePart.split("-");

    if (!year || !month || !day) return datePart;

    return `${day}/${month}/${year}`;
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case "OPEN":
        return "status-open";
      case "BOOKED":
      case "ACCEPTED":
        return "status-booked";
      case "COMPLETED":
        return "status-completed";
      case "CANCELLED":
        return "status-cancelled";
      default:
        return "status-default";
    }
  };

  return (
    <div className="my-requests-page">

      <div className="my-requests-header">
        <div>
          <span className="requests-breadcrumb">
            Dashboard / My Requests
          </span>

          <h1>My Delivery Requests</h1>

          <p>
            Track and manage all your goods transportation requests.
          </p>
        </div>

        <Link to="/trader/create-request" className="new-request-btn">
          <Plus size={18} />
          Create New Request
        </Link>
      </div>

      <div className="requests-summary">
        <div className="summary-card">
          <span>Total Requests</span>
          <h2>{requests.length}</h2>
          <p>All your delivery requests</p>
        </div>

        <div className="summary-card">
          <span>Open Requests</span>
          <h2>
            {requests.filter(r => r.status?.toUpperCase() === "OPEN").length}
          </h2>
          <p>Waiting for quotations</p>
        </div>

        <div className="summary-card">
          <span>Completed Requests</span>
          <h2>
            {requests.filter(r => r.status?.toUpperCase() === "COMPLETED").length}
          </h2>
          <p>Successfully delivered</p>
        </div>
      </div>

      <div className="requests-list-heading">
        <div>
          <h2>All Requests</h2>
          <p>Your recently created delivery requests.</p>
        </div>
        <span>{requests.length} Requests</span>
      </div>

      {loading && (
        <div className="requests-message">
          Loading your delivery requests...
        </div>
      )}

      {error && (
        <div className="requests-error">
          {error}
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="empty-requests">
          <div className="empty-request-icon">
            <Package size={35} />
          </div>

          <h2>No delivery requests yet</h2>

          <p>
            You haven't created any delivery requests.
            Start by posting your first transportation requirement.
          </p>

          <Link to="/trader/create-request" className="new-request-btn">
            <Plus size={18} />
            Create Your First Request
          </Link>
        </div>
      )}

      {!loading && !error && requests.length > 0 && (
        <div className="requests-list">

          {requests.map((request) => (
            <div className="my-request-card" key={request.request_id}>

              <div className="my-request-top">
                <div>
                  <span className="request-id">
                    REQUEST #{request.request_id}
                  </span>

                  <h3>
                    {request.pickup_city}
                    <ArrowRight size={18} />
                    {request.delivery_city}
                  </h3>
                </div>

                <span className={`request-status-badge ${getStatusClass(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="request-route-details">
                <div className="route-detail">
                  <MapPin size={18} />
                  <div>
                    <span>Pickup Address</span>
                    <p>{request.pickup_address}</p>
                  </div>
                </div>

                <div className="route-detail">
                  <MapPin size={18} />
                  <div>
                    <span>Delivery Address</span>
                    <p>{request.delivery_address}</p>
                  </div>
                </div>
              </div>

              <div className="request-card-bottom">

                <div className="request-meta">
                  <Package size={17} />
                  <div>
                    <span>Goods</span>
                    <strong>{request.goods_description}</strong>
                  </div>
                </div>

                <div className="request-meta">
                  <Truck size={17} />
                  <div>
                    <span>Vehicle</span>
                    <strong>
                      {request.vehicle_type?.replaceAll("_", " ")}
                    </strong>
                  </div>
                </div>

                <div className="request-meta">
                  <Package size={17} />
                  <div>
                    <span>Weight</span>
                    <strong>{request.weight_kg} KG</strong>
                  </div>
                </div>

                <div className="request-meta">
                  <CalendarDays size={17} />
                  <div>
                    <span>Delivery Date</span>
                    <strong>{formatDate(request.delivery_date)}</strong>
                  </div>
                </div>

              </div>

            </div>
          ))}

        </div>
      )}

      <div className="requests-footer">
        <Link to="/trader">← Back to Dashboard</Link>
      </div>

    </div>
  );
}

export default MyRequests;
