
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Package,
  Truck,
  CalendarDays,
  Plus,
  ArrowRight,
  Pencil,
  Trash2,
  X,
  Save
} from "lucide-react";

import api from "../../services/api";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [cancellingId, setCancellingId] = useState(null);

  const [formData, setFormData] = useState({
    pickup_city: "",
    delivery_city: "",
    pickup_address: "",
    delivery_address: "",
    goods_description: "",
    weight_kg: "",
    vehicle_type: "BIKE",
    delivery_date: ""
  });

  // READ: Fetch trader's requests
  const fetchRequests = async () => {
    try {
      setError("");

      const response = await api.get(
        "/delivery-requests/my-requests"
      );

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

  useEffect(() => {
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

  // Open edit form with existing request details
  const handleEdit = (request) => {
    setActionMessage("");
    setActionError("");
    setEditingId(request.request_id);

    setFormData({
      pickup_city: request.pickup_city || "",
      delivery_city: request.delivery_city || "",
      pickup_address: request.pickup_address || "",
      delivery_address: request.delivery_address || "",
      goods_description: request.goods_description || "",
      weight_kg: request.weight_kg || "",
      vehicle_type: request.vehicle_type || "BIKE",
      delivery_date: request.delivery_date
        ? String(request.delivery_date).split("T")[0]
        : ""
    });
  };

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // UPDATE: Save edited request
  const handleUpdate = async (e) => {
    e.preventDefault();

    setActionMessage("");
    setActionError("");

    try {
      setSaving(true);

      await api.put(
        `/delivery-requests/${editingId}`,
        {
          ...formData,
          weight_kg: Number(formData.weight_kg)
        }
      );

      setEditingId(null);
      setActionMessage("Delivery request updated successfully.");

      await fetchRequests();
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
        "Unable to update delivery request."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE: Cancel request (soft delete)
  const handleCancel = async (requestId) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel request #${requestId}?`
    );

    if (!confirmed) return;

    setActionMessage("");
    setActionError("");
    setCancellingId(requestId);

    try {
      await api.delete(`/delivery-requests/${requestId}`);

      setActionMessage(
        `Request #${requestId} cancelled successfully.`
      );

      await fetchRequests();
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
        "Unable to cancel delivery request."
      );
    } finally {
      setCancellingId(null);
    }
  };

  const handleCloseEdit = () => {
    setEditingId(null);
    setActionError("");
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

        <Link
          to="/trader/create-request"
          className="new-request-btn"
        >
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
            {requests.filter(
              (r) => r.status?.toUpperCase() === "OPEN"
            ).length}
          </h2>
          <p>Waiting for quotations</p>
        </div>

        <div className="summary-card">
          <span>Completed Requests</span>
          <h2>
            {requests.filter(
              (r) => r.status?.toUpperCase() === "COMPLETED"
            ).length}
          </h2>
          <p>Successfully delivered</p>
        </div>
      </div>

      {/* Success and error messages */}
      {actionMessage && (
        <div className="requests-success">
          {actionMessage}
        </div>
      )}

      {actionError && (
        <div className="requests-error">
          {actionError}
        </div>
      )}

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

          <Link
            to="/trader/create-request"
            className="new-request-btn"
          >
            <Plus size={18} />
            Create Your First Request
          </Link>
        </div>
      )}

      {!loading && !error && requests.length > 0 && (
        <div className="requests-list">

          {requests.map((request) => (
            <div
              className="my-request-card"
              key={request.request_id}
            >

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

                <span
                  className={`request-status-badge ${getStatusClass(request.status)}`}
                >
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
                    <strong>
                      {formatDate(request.delivery_date)}
                    </strong>
                  </div>
                </div>

              </div>

              {/* Edit and Cancel buttons for OPEN requests */}
              {request.status?.toUpperCase() === "OPEN" && (
                <div className="request-actions">

                  <button
                    type="button"
                    className="edit-request-btn"
                    onClick={() => handleEdit(request)}
                    disabled={saving || cancellingId !== null}
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="cancel-request-btn"
                    onClick={() => handleCancel(request.request_id)}
                    disabled={cancellingId !== null || saving}
                  >
                    <Trash2 size={16} />
                    {cancellingId === request.request_id
                      ? "Cancelling..."
                      : "Cancel Request"}
                  </button>

                </div>
              )}

            </div>
          ))}

        </div>
      )}

      {/* Edit request form */}
      {editingId !== null && (
        <div className="edit-request-overlay">
          <div className="edit-request-modal">

            <div className="edit-modal-header">
              <div>
                <span>REQUEST #{editingId}</span>
                <h2>Edit Delivery Request</h2>
              </div>

              <button
                type="button"
                className="close-edit-btn"
                onClick={handleCloseEdit}
                disabled={saving}
                aria-label="Close edit form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleUpdate}>

              <div className="edit-form-grid">

                <div className="form-group">
                  <label>Pickup City</label>
                  <input
                    type="text"
                    name="pickup_city"
                    value={formData.pickup_city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Delivery City</label>
                  <input
                    type="text"
                    name="delivery_city"
                    value={formData.delivery_city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Pickup Address</label>
                  <input
                    type="text"
                    name="pickup_address"
                    value={formData.pickup_address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Delivery Address</label>
                  <input
                    type="text"
                    name="delivery_address"
                    value={formData.delivery_address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Goods Description</label>
                  <input
                    type="text"
                    name="goods_description"
                    value={formData.goods_description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Weight (KG)</label>
                  <input
                    type="number"
                    name="weight_kg"
                    value={formData.weight_kg}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select
                    name="vehicle_type"
                    value={formData.vehicle_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="BIKE">Bike</option>
                    <option value="AUTO">Auto</option>
                    <option value="MINI_TRUCK">Mini Truck</option>
                    <option value="HEAVY_TRUCK">Heavy Truck</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Delivery Date</label>
                  <input
                    type="date"
                    name="delivery_date"
                    value={formData.delivery_date}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              {actionError && (
                <div className="requests-error">
                  {actionError}
                </div>
              )}

              <div className="edit-form-actions">

                <button
                  type="button"
                  className="edit-cancel-btn"
                  onClick={handleCloseEdit}
                  disabled={saving}
                >
                  Close
                </button>

                <button
                  type="submit"
                  className="edit-save-btn"
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      <div className="requests-footer">
        <Link to="/trader">← Back to Dashboard</Link>
      </div>

    </div>
  );
}

export default MyRequests;
