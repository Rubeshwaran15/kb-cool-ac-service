import React from "react";
import { ShieldCheck, UserCheck, Tag, Calendar, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";
import WhatsAppIcon from "./WhatsAppIcon";
import { openDirectWhatsAppChat } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        padding: "2rem 0 2.75rem",
        background: "linear-gradient(180deg, #EAFBFD 0%, #FFFFFF 100%)",
        borderBottom: "1px solid #DCECEF"
      }}
    >
      <div className="container grid-2">
        {/* Left Column */}
        <div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.38rem 0.95rem",
              borderRadius: 999,
              background: "#163D4B",
              color: "#37C5D5",
              fontSize: "0.78rem",
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase"
            }}
          >
            KB COOL AC SERVICE
          </span>

          <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 3rem)", fontWeight: 800, marginTop: "0.85rem" }}>
            {BUSINESS_CONFIG.tagline}
          </h1>

          <h2 style={{ fontSize: "1.18rem", fontWeight: 700, color: "#079DB8", marginTop: "0.65rem" }}>
            {BUSINESS_CONFIG.supportingHeading}
          </h2>

          <p style={{ color: "#647B85", fontSize: "1rem", marginTop: "0.75rem", maxWidth: 600 }}>
            {BUSINESS_CONFIG.heroDescription}
          </p>

          {/* Inspection Charge Banner */}
          <div
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.6rem",
              background: "#EAFBFD",
              border: "1px solid #37C5D5",
              padding: "0.8rem 1.25rem",
              borderRadius: 14,
              marginTop: "1.1rem"
            }}
          >
            <strong style={{ color: "#079DB8", fontSize: "1.02rem" }}>
              Inspection Charges Starting at &#8377;200
            </strong>
            <span style={{ color: "#163D4B", fontSize: "0.88rem", fontWeight: 500 }}>
              &bull; Upfront quote before any repair work begins
            </span>
          </div>

          {/* Primary CTA Buttons (Evenly aligned on Mobile & Desktop) */}
          <div className="hero-cta-row">
            <a href="#booking" className="btn btn-primary">
              <Calendar size={18} />
              <span>Book AC Service</span>
            </a>
            <button
              type="button"
              onClick={() => openDirectWhatsAppChat()}
              className="btn btn-outline"
            >
              <span style={{ color: "#25D366", display: "inline-flex" }}>
                <WhatsAppIcon size={18} />
              </span>
              <span>Chat on WhatsApp</span>
            </button>
          </div>

          {/* Three Trust Highlights (Zero clipping on mobile!) */}
          <div className="hero-trust-grid">
            <div className="card hero-trust-card">
              <ShieldCheck size={19} color="#079DB8" style={{ flexShrink: 0 }} />
              <strong>Professional AC Service</strong>
            </div>
            <div className="card hero-trust-card">
              <UserCheck size={19} color="#079DB8" style={{ flexShrink: 0 }} />
              <strong>Reliable Technicians</strong>
            </div>
            <div className="card hero-trust-card">
              <Tag size={19} color="#079DB8" style={{ flexShrink: 0 }} />
              <strong>Affordable Pricing</strong>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className="card" style={{ borderRadius: 24, border: "4px solid #FFFFFF" }}>
            <img
              src="/images/hero-ac-service.jpg"
              alt="KB Cool AC Service technician servicing split AC in Chennai"
              style={{ width: "100%", height: "auto", objectFit: "cover" }}
            />
            <div
              style={{
                padding: "0.95rem 1.25rem",
                background: "#FFFFFF",
                borderTop: "1px solid #DCECEF",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                flexWrap: "wrap"
              }}
            >
              <div>
                <strong style={{ display: "block", fontSize: "0.9rem", color: "#163D4B" }}>
                  Doorstep AC Service Across Chennai
                </strong>
                <span style={{ fontSize: "0.78rem", color: "#647B85" }}>
                  Split, Window &amp; Inverter AC Specialists
                </span>
              </div>
              <a
                href={`tel:${BUSINESS_CONFIG.contactNumberTel}`}
                className="btn btn-outline"
                style={{ padding: "0.45rem 0.9rem", fontSize: "0.8rem" }}
              >
                <Phone size={14} color="#079DB8" />
                <span>Call {BUSINESS_CONFIG.contactNumberDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
