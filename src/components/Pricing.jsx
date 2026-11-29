import React from "react";
import { Info, CheckCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding">
      <div className="container">
        <div
          style={{
            background: "linear-gradient(135deg, #163D4B 0%, #0E2933 100%)",
            color: "#FFFFFF",
            borderRadius: 28,
            padding: "clamp(1.75rem, 4vw, 3.5rem)",
            border: "1px solid #079DB8"
          }}
        >
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <span className="badge-aqua">Transparent Service Pricing</span>
              <h2
                style={{
                  color: "#FFFFFF",
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 800,
                  marginTop: "0.85rem"
                }}
              >
                Professional AC Service at Transparent Prices.
              </h2>
              <p style={{ color: "#EAFBFD", marginTop: "1rem", fontSize: "1.02rem", lineHeight: 1.65 }}>
                An inspection charge starting at &#8377;200 applies for an initial AC inspection. Additional repair, maintenance, spare-part and service charges depend on the actual issue and work required.
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                  background: "rgba(255, 255, 255, 0.09)",
                  border: "1px solid rgba(55, 197, 213, 0.4)",
                  padding: "1rem 1.25rem",
                  borderRadius: 16,
                  marginTop: "1.25rem"
                }}
              >
                <Info size={20} color="#37C5D5" style={{ flexShrink: 0, marginTop: 3 }} />
                <strong style={{ fontSize: "0.95rem", lineHeight: 1.5 }}>
                  {BUSINESS_CONFIG.pricingNote}
                </strong>
              </div>
            </div>

            <div className="card" style={{ padding: "2rem", color: "#163D4B" }}>
              <div
                style={{
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  color: "#079DB8",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em"
                }}
              >
                Initial Doorstep Diagnosis
              </div>
              <h3 style={{ fontSize: "1.45rem", fontWeight: 800, marginTop: "0.35rem" }}>
                AC Inspection Charge
              </h3>

              <div
                style={{
                  background: "#EAFBFD",
                  border: "1px solid #DCECEF",
                  padding: "1.35rem 1rem",
                  borderRadius: 16,
                  marginTop: "1.1rem",
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "center",
                  gap: "0.45rem"
                }}
              >
                <span style={{ fontSize: "2.35rem", fontWeight: 800, color: "#079DB8", lineHeight: 1 }}>
                  &#8377;200
                </span>
                <span style={{ fontSize: "1rem", fontWeight: 700, color: "#163D4B" }}>
                  Onwards
                </span>
              </div>

              <ul style={{ listStyle: "none", marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <li style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.93rem" }}>
                  <CheckCircle size={18} color="#079DB8" style={{ flexShrink: 0 }} />
                  <span>Doorstep AC inspection across Chennai</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.93rem" }}>
                  <CheckCircle size={18} color="#079DB8" style={{ flexShrink: 0 }} />
                  <span>Clear fault explanation before repair work</span>
                </li>
              </ul>

              <a href="#booking" className="btn btn-primary" style={{ width: "100%", marginTop: "1.35rem" }}>
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
