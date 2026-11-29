import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import { BUSINESS_CONFIG, SERVICES_LIST } from "../config/business";
import WhatsAppIcon from "./WhatsAppIcon";
import {
  FIELD_LIMITS,
  openBookingWhatsApp,
  isValidIndianMobile,
  isAllowedService
} from "../utils/whatsapp";

const SESSION_KEY = "kbcool_booking_popup_shown";

export default function BookingPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    customerName: "",
    mobileNumber: "",
    serviceLocation: "",
    selectedService: "",
    acBrand: "",
    acType: "Split AC",
    preferredDate: "",
    problemDescription: ""
  });

    // Trigger once per session 7 seconds after the user starts scrolling
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Ignore storage restrictions
    }

    let timerId = null;

    const handleScroll = () => {
      if (window.scrollY > 40) {
        window.removeEventListener("scroll", handleScroll);
        timerId = setTimeout(() => {
          setIsOpen(true);
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // Ignore
          }
        }, 7000);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobileNumber") {
      const cleaned = value.replace(/\D/g, "").slice(0, FIELD_LIMITS.mobileNumber);
      setFormData((prev) => ({ ...prev, mobileNumber: cleaned }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!isValidIndianMobile(formData.mobileNumber)) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!formData.serviceLocation.trim()) {
      setErrorMsg("Please enter your Chennai locality.");
      return;
    }
    if (!isAllowedService(formData.selectedService)) {
      setErrorMsg("Please select an AC service.");
      return;
    }

    openBookingWhatsApp(formData);
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-booking-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsOpen(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 140,
            background: "rgba(14, 41, 51, 0.65)",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem"
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: "#FFFFFF", willChange: "transform, opacity",
              borderRadius: 24,
              maxWidth: 440,
              width: "100%",
              padding: "1.65rem",
              boxShadow: "0 28px 65px rgba(14, 41, 51, 0.32)",
              border: "1px solid rgba(7, 157, 184, 0.25)",
              position: "relative",
              maxHeight: "92vh",
              overflowY: "auto"
            }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close booking popup"
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                width: 34,
                height: 34,
                borderRadius: "50%",
                border: "1px solid rgba(22, 61, 75, 0.12)",
                background: "#F4FAFC",
                color: "#163D4B",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              <X size={17} />
            </button>

            <span className="badge-aqua">Quick Doorstep Booking</span>
            <h3
              id="quick-booking-title"
              style={{ fontSize: "1.35rem", fontWeight: 700, marginTop: "0.55rem", color: "#163D4B" }}
            >
              Book AC Service in 30 Seconds
            </h3>
            <p style={{ fontSize: "0.85rem", color: "#5B727C", marginTop: "0.25rem", marginBottom: "1rem" }}>
              Inspection starting at &#8377;200 &bull; Instant WhatsApp confirmation
            </p>

            {errorMsg && (
              <div
                role="alert"
                style={{
                  background: "#FEF2F2",
                  border: "1px solid #FECACA",
                  color: "#991B1B",
                  padding: "0.65rem 0.85rem",
                  borderRadius: 10,
                  marginBottom: "0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.82rem",
                  fontWeight: 600
                }}
              >
                <AlertCircle size={16} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group" style={{ marginBottom: "0.75rem" }}>
                <label className="form-label" htmlFor="popupName">Customer Name *</label>
                <input
                  id="popupName"
                  name="customerName"
                  type="text"
                  maxLength={FIELD_LIMITS.customerName}
                  className="form-control"
                  placeholder="Enter your name"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "0.75rem" }}>
                <label className="form-label" htmlFor="popupMobile">Mobile Number *</label>
                <input
                  id="popupMobile"
                  name="mobileNumber"
                  type="tel"
                  inputMode="numeric"
                  maxLength={FIELD_LIMITS.mobileNumber}
                  className="form-control"
                  placeholder="10-digit mobile number"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "0.75rem" }}>
                <label className="form-label" htmlFor="popupLocation">Chennai Locality *</label>
                <input
                  id="popupLocation"
                  name="serviceLocation"
                  type="text"
                  maxLength={FIELD_LIMITS.serviceLocation}
                  className="form-control"
                  placeholder="e.g. Nerkundram, Anna Nagar, Velachery"
                  value={formData.serviceLocation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label className="form-label" htmlFor="popupService">Select AC Service *</label>
                <select
                  id="popupService"
                  name="selectedService"
                  className="form-control"
                  value={formData.selectedService}
                  onChange={handleChange}
                  required
                >
                  <option value="">-- Choose AC Service --</option>
                  {SERVICES_LIST.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-whatsapp" style={{ width: "100%", padding: "0.85rem" }}>
                <WhatsAppIcon size={19} />
                <span>Send Booking via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}