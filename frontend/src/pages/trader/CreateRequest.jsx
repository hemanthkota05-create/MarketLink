
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

function CreateRequest() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    pickup_city: "",
    delivery_city: "",
    pickup_address: "",
    delivery_address: "",
    goods_description: "",
    weight_kg: "",
    vehicle_type: "MINI_TRUCK",
    delivery_date: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/delivery-requests", {
        ...form,
        weight_kg: Number(form.weight_kg)
      });

      alert(response.data.message || "Delivery request created successfully!");
      navigate("/trader/requests");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create delivery request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-request-page">

      <div className="request-page-header">
        <div>
          <Link to="/trader" className="request-breadcrumb">
            Dashboard / 
          </Link>
          <span className="request-breadcrumb-current"> Create Request</span>

          <h1>Create Delivery Request</h1>
          <p>
            Provide your transportation details and connect
            with delivery partners.
          </p>
        </div>

        <div className="request-header-icon">
          🚚
        </div>
      </div>

      <div className="request-layout">

        <div className="request-form-card">

          <div className="form-section-heading">
            <span className="section-number">01</span>
            <div>
              <h2>Route Information</h2>
              <p>Where should your goods be picked up and delivered?</p>
            </div>
          </div>

          {error && <div className="request-error">{error}</div>}

          <form onSubmit={handleSubmit}>

            <div className="form-grid">
              <div className="form-group">
                <label>Pickup City *</label>
                <input
                  type="text"
                  name="pickup_city"
                  value={form.pickup_city}
                  onChange={handleChange}
                  placeholder="e.g. Guntur"
                  required
                />
              </div>

              <div className="form-group">
                <label>Delivery City *</label>
                <input
                  type="text"
                  name="delivery_city"
                  value={form.delivery_city}
                  onChange={handleChange}
                  placeholder="e.g. Vijayawada"
                  required
                />
              </div>

              <div className="form-group">
                <label>Pickup Address *</label>
                <textarea
                  name="pickup_address"
                  value={form.pickup_address}
                  onChange={handleChange}
                  placeholder="Enter complete pickup address"
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Delivery Address *</label>
                <textarea
                  name="delivery_address"
                  value={form.delivery_address}
                  onChange={handleChange}
                  placeholder="Enter complete delivery address"
                  rows="3"
                  required
                />
              </div>
            </div>

            <div className="form-divider"></div>

            <div className="form-section-heading">
              <span className="section-number">02</span>
              <div>
                <h2>Goods Information</h2>
                <p>Tell us what you need to transport.</p>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group full-width">
                <label>Goods Description *</label>
                <textarea
                  name="goods_description"
                  value={form.goods_description}
                  onChange={handleChange}
                  placeholder="Describe your goods (e.g. Rice bags, Furniture, Electronics)"
                  rows="3"
                  required
                />
              </div>

              <div className="form-group">
                <label>Total Weight (KG) *</label>
                <input
                  type="number"
                  name="weight_kg"
                  value={form.weight_kg}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  min="0.01"
                  step="0.01"
                  required
                />
              </div>

              <div className="form-group">
                <label>Required Vehicle *</label>
                <select
                  name="vehicle_type"
                  value={form.vehicle_type}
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
                <label>Expected Delivery Date *</label>
                <input
                  type="date"
                  name="delivery_date"
                  value={form.delivery_date}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>

            <div className="form-divider"></div>

            <div className="request-form-actions">
              <Link to="/trader" className="cancel-request-btn">
                Cancel
              </Link>

              <button
                type="submit"
                className="submit-request-btn"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Delivery Request →"}
              </button>
            </div>

          </form>
        </div>

        <aside className="request-info-panel">

          <div className="info-panel-icon">📦</div>

          <h2>How MarketLink Works</h2>
          <p>
            Get your goods delivered with the help of verified
            transportation partners.
          </p>

          <div className="info-step">
            <span>1</span>
            <div>
              <h3>Create a request</h3>
              <p>Enter your pickup, delivery and goods details.</p>
            </div>
          </div>

          <div className="info-step">
            <span>2</span>
            <div>
              <h3>Receive quotations</h3>
              <p>Delivery partners can submit their prices.</p>
            </div>
          </div>

          <div className="info-step">
            <span>3</span>
            <div>
              <h3>Choose a partner</h3>
              <p>Compare quotations and select a suitable partner.</p>
            </div>
          </div>

          <div className="request-tip">
            <strong>💡 Tip</strong>
            <p>
              Provide accurate addresses, weight and delivery dates
              to receive suitable quotations.
            </p>
          </div>

        </aside>

      </div>
    </div>
  );
}

export default CreateRequest;
