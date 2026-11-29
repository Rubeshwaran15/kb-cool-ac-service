import React from "react";
import { Phone, MapPin, Clock } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";
import WhatsAppIcon from "./WhatsAppIcon";

export default function Contact() {
  return (
    <section id="contact" className="section-padding section-alt">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <span className="badge-aqua">Contact Us</span>
          <h2 style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", fontWeight: 800, marginTop: "0.5rem" }}>
            Get in Touch With {BUSINESS_CONFIG.businessName}
          </h2>
        </div>

        <div className="features-grid" style={{ marginTop: "1rem", gap: "1rem" }}>
          {/* Phone Card */}
          <div
            className="card"
            style={{
              padding: "1.25rem 1.35rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "0.85rem"
            }}
          >
            <div>
              <Phone size={22} color="#079DB8" />
              <h3 style={{ fontSize: "1.08rem", fontWeight: 800, marginTop: "0.5rem" }}>
                Phone: {BUSINESS_CONFIG.contactNumberDisplay}
              </h3>
              <p style={{ color: "#647B85", fontSize: "0.86rem", marginTop: "0.3rem", lineHeight: 1.5 }}>
                Direct call support for doorstep AC installation, servicing, and repairs across Chennai.
              </p>
            </div>
            <a href={`tel:${BUSINESS_CONFIG.contactNumberTel}`} className="btn btn-primary" style={{ width: "100%", padding: "0.68rem 1rem" }}>
              <Phone size={15} />
              <span>Call KB Cool</span>
            </a>
          </div>

          {/* WhatsApp Card */}
          <div
            className="card"
            style={{
              padding: "1.25rem 1.35rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "0.85rem"
            }}
          >
            <div>
              <span style={{ color: "#25D366", display: "inline-flex" }}>
                <WhatsAppIcon size={24} />
              </span>
              <h3 style={{ fontSize: "1.08rem", fontWeight: 800, marginTop: "0.5rem" }}>
                WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}
              </h3>
              <p style={{ color: "#647B85", fontSize: "0.86rem", marginTop: "0.3rem", lineHeight: 1.5 }}>
                Instant Click-to-Chat on WhatsApp for service inquiries and quick booking.
              </p>
            </div>
            <a
              href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                BUSINESS_CONFIG.defaultWhatsAppGreeting
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: "100%", padding: "0.68rem 1rem" }}
            >
              <WhatsAppIcon size={17} />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Address & Hours Card */}
          <div
            className="card"
            style={{
              padding: "1.25rem 1.35rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "0.65rem"
            }}
          >
            <div>
              <MapPin size={22} color="#079DB8" />
              <h3 style={{ fontSize: "1.02rem", fontWeight: 800, marginTop: "0.5rem", lineHeight: 1.35 }}>
                {BUSINESS_CONFIG.address}
              </h3>
              <p style={{ color: "#647B85", fontSize: "0.85rem", marginTop: "0.3rem", lineHeight: 1.45 }}>
                Serving residential and commercial customers across all Chennai neighborhoods.
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem", fontSize: "0.82rem", color: "#163D4B", paddingTop: "0.5rem", borderTop: "1px solid rgba(22, 61, 75, 0.08)" }}>
              <Clock size={15} color="#079DB8" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>{BUSINESS_CONFIG.workingHoursPlaceholder}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
