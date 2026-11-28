import React from "react";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import { BUSINESS_CONFIG, SERVICES_LIST } from "../config/business";

const InstagramLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#FDF497" />
        <stop offset="5%" stopColor="#FDF497" />
        <stop offset="45%" stopColor="#FD5949" />
        <stop offset="60%" stopColor="#D6249F" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#igGrad)" />
    <rect x="5" y="5" width="14" height="14" rx="4" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="3.2" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="16.3" cy="7.7" r="1.05" fill="#FFFFFF" />
  </svg>
);

const FacebookLogo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#1877F2" />
    <path
      d="M15.7 12.8L16.2 9.8H13.3V7.85C13.3 7.03 13.7 6.23 14.99 6.23H16.3V3.68C16.3 3.68 15.11 3.48 13.97 3.48C11.59 3.48 10.04 4.92 10.04 7.53V9.8H7.38V12.8H10.04V20.06C10.57 20.14 11.12 20.19 11.67 20.19C12.22 20.19 12.77 20.14 13.3 20.06V12.8H15.7Z"
      fill="#FFFFFF"
    />
  </svg>
);

const LinkedInLogo = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect width="24" height="24" rx="5" fill="#0A66C2" />
    <path
      d="M7.5 10.2V18.2H4.9V10.2H7.5ZM6.2 6.1C7.05 6.1 7.6 6.66 7.6 7.4C7.6 8.12 7.05 8.7 6.18 8.7H6.16C5.33 8.7 4.78 8.12 4.78 7.4C4.78 6.66 5.35 6.1 6.2 6.1ZM19.2 13.55V18.2H16.6V13.86C16.6 12.77 16.21 12.02 15.23 12.02C14.48 12.02 14.04 12.52 13.84 13.01C13.77 13.18 13.75 13.43 13.75 13.68V18.2H11.15C11.15 18.2 11.18 10.9 11.15 10.2H13.75V11.34C14.1 10.8 14.72 10.02 16.09 10.02C17.8 10.02 19.2 11.14 19.2 13.55Z"
      fill="#FFFFFF"
    />
  </svg>
);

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
                src="/images/kb-cool-logo.png"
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

            {/* Original Colored Instagram & Facebook Logos (Ready for href once accounts are created) */}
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
                  cursor: "default"
                }}
              >
                <InstagramLogo />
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
                  cursor: "default"
                }}
              >
                <FacebookLogo />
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

        {/* Copyright + Developer Credit & Original LinkedIn Logo */}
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
                gap: "0.45rem",
                padding: "0.32rem 0.75rem",
                borderRadius: 8,
                background: "rgba(255, 255, 255, 0.12)",
                border: "1px solid rgba(55, 197, 213, 0.5)",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "0.78rem"
              }}
            >
              <LinkedInLogo />
              <span>Reach Out on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

