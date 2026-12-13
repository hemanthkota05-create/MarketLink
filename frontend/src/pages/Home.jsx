
import React from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  Package,
  MapPin,
  ShieldCheck
} from "lucide-react";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">

          <span className="hero-label">
            SMART LOGISTICS MARKETPLACE
          </span>

          <h1>
            Transport Your Goods.
            Connect With The Right Partner.
          </h1>

          <p>
            MarketLink connects traders with reliable
            delivery partners for local and long-distance
            transportation.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Get Started
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>

        </div>
      </section>

      <section className="features">

        <h2>Why Choose MarketLink?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <Package size={35} />
            <h3>Easy Booking</h3>
            <p>Create delivery requests easily.</p>
          </div>

          <div className="feature-card">
            <Truck size={35} />
            <h3>Multiple Vehicles</h3>
            <p>Choose bikes, autos and trucks.</p>
          </div>

          <div className="feature-card">
            <MapPin size={35} />
            <h3>Delivery Tracking</h3>
            <p>Track your delivery status.</p>
          </div>

          <div className="feature-card">
            <ShieldCheck size={35} />
            <h3>Verified Partners</h3>
            <p>Connect with approved delivery partners.</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
