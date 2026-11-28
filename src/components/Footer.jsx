import React from "react";
import { MapPin, Phone, MessageCircle, Mail, Instagram, Facebook, Linkedin } from "lucide-react";
import { BUSINESS_CONFIG, SERVICES_LIST } from "../config/business";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#163D4B",
        color: "#FFFFFF",
        padding: "4rem 0 2.5rem",
        borderTop: "4px solid #079DB8"
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "2.5rem",
            paddingBottom: "2.5rem",
            borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
          }}
        >
          {/* Brand Column */}
          <div>
            <div
              style={{
                display: "inline-block",
                background: "#FFFFFF",
                padding: "0.55rem 0.9rem",
                borderRadius: 16,
                border: "2px solid #37C5D5"
              }}
            >
              <img
                src="/images/kb-cool-logo.jpg?v=3"
                alt="KB COOL AC SERVICE"
                style={{ height: 52, width: "auto", objectFit: "contain" }}
              />
            </div>
            <p style={{ color: "#37C5D5", fontWeight: 700, marginTop: "0.85rem", fontSize: "0.92rem" }}>
              "{BUSINESS_CONFIG.tagline}"
            </p>
            <p style={{ color: "#EAFBFD", opacity: 0.8, fontSize: "0.88rem", marginTop: "0.5rem" }}>
              Professional AC installation, servicing, jet wash deep cleaning, gas charging and repair across Chennai, Tamil Nadu.
            </p>

            {/* Instagram & Facebook Icons (Ready for account links once created) */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "1rem" }}>
              <span
                title="Instagram (Coming Soon)"
                aria-label="Instagram"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "1px solid rgba(55, 197, 213, 0.35)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#EAFBFD",
                  cursor: "default"
                }}
              >
                <Instagram size={18} />
              </span>
              <span
                title="Facebook (Coming Soon)"
                aria-label="Facebook"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "1px solid rgba(55, 197, 213, 0.35)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#EAFBFD",
                  cursor: "default"
                }}
              >
                <Facebook size={18} />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "#37C5D5", fontSize: "0.9rem", textTransform: "uppercase", marginBottom: "0.85rem" }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", lineHeight: 2, fontSize: "0.9rem" }}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#pricing">Pricing (₹200+)</a></li>
              <li><a href="#booking">Book AC Service</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Main Services */}
          <div>
            <h4 style={{ color: "#37C5D5", fontSize: "0.9rem", textTransform: "uppercase", marginBottom: "0.85rem" }}>
              Main Services
            </h4>
            <ul style={{ listStyle: "none", lineHeight: 1.9, fontSize: "0.88rem" }}>
              {SERVICES_LIST.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <a href="#booking">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details + Small Google Map Box */}
          <div>
            <h4 style={{ color: "#37C5D5", fontSize: "0.9rem", textTransform: "uppercase", marginBottom: "0.85rem" }}>
              Contact Details
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.88rem" }}>
              <p style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", margin: 0 }}>
                <MapPin size={16} color="#37C5D5" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BUSINESS_CONFIG.address}</span>
              </p>

              <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: 0, fontWeight: 700 }}>
                <Phone size={15} color="#37C5D5" style={{ flexShrink: 0 }} />
                <a href={`tel:${BUSINESS_CONFIG.contactNumberTel}`}>
                  {BUSINESS_CONFIG.contactNumberDisplay}
                </a>
              </p>

              <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: 0, fontWeight: 700 }}>
                <MessageCircle size={15} color="#37C5D5" style={{ flexShrink: 0 }} />
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    BUSINESS_CONFIG.defaultWhatsAppGreeting
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#37C5D5" }}
                >
                  {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              </p>

              <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: 0, fontWeight: 600 }}>
                <Mail size={15} color="#37C5D5" style={{ flexShrink: 0 }} />
                <a href={`mailto:${BUSINESS_CONFIG.email}`} style={{ color: "#EAFBFD" }}>
                  {BUSINESS_CONFIG.email}
                </a>
              </p>
            </div>

            {/* Small Google Map Box (13°04'08.3"N 80°11'00.5"E) */}
            <div
              style={{
                marginTop: "0.95rem",
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid rgba(55, 197, 213, 0.45)",
                background: "#0E2933"
              }}
            >
              <iframe
                title="KB Cool AC Service Location - Nerkundram, Chennai"
                src={BUSINESS_CONFIG.mapEmbedUrl}
                width="100%"
                height="135"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={BUSINESS_CONFIG.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  textAlign: "center",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#37C5D5",
                  padding: "0.4rem 0.5rem",
                  background: "#0E2933"
                }}
              >
                Open Location in Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Copyright + Developer Credit & LinkedIn Reach Out */}
        <div
          style={{
            paddingTop: "1.75rem",
            textAlign: "center",
            fontSize: "0.85rem",
            color: "#EAFBFD",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.6rem"
          }}
        >
          <div>{BUSINESS_CONFIG.copyright}</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: "0.65rem", fontSize: "0.82rem", color: "#EAFBFD" }}>
            <span>
              Created by <strong style={{ color: "#FFFFFF" }}>{BUSINESS_CONFIG.developer.name}</strong>
            </span>
            <span style={{ opacity: 0.5 }}>|</span>
            <a
              href={BUSINESS_CONFIG.developer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.32rem 0.75rem",
                borderRadius: 8,
                background: "rgba(7, 157, 184, 0.22)",
                border: "1px solid rgba(55, 197, 213, 0.5)",
                color: "#37C5D5",
                fontWeight: 700,
                fontSize: "0.78rem"
              }}
            >
              <Linkedin size={14} />
              <span>Reach Out on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

