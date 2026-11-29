import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SERVICES_LIST } from "../config/business";
import ServiceCard from "./ServiceCard";
import WhatsAppIcon from "./WhatsAppIcon";
import { openDirectWhatsAppChat } from "../utils/whatsapp";

export default function Services({ onSelectService }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalService, setModalService] = useState(null);
  const trackRef = useRef(null);

  const categories = [
    "All",
    "Servicing & Cleaning",
    "Repair & Gas Charging",
    "Installation & Shifting",
    "AMC & Commercial"
  ];

  const filteredServices =
    selectedCategory === "All"
      ? SERVICES_LIST
      : SERVICES_LIST.filter((s) => s.category === selectedCategory);

  // Reset horizontal scroll position when changing category
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [selectedCategory]);

  // Close Service Detail modal on Escape key
  useEffect(() => {
    if (!modalService) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setModalService(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalService]);

  const scrollCarousel = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollAmount = Math.max(track.clientWidth * 0.78, 280);
    track.scrollBy({
      left: direction === "next" ? scrollAmount : -scrollAmount,
      behavior: "smooth"
    });
  };

  const handleTrackKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollCarousel("next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollCarousel("prev");
    }
  };

  return (
    <section id="services" className="section-padding section-alt">
      <div className="container">
        <div className="services-header-row">
          <div>
            <span className="badge-aqua">Our AC Services</span>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 800, marginTop: "0.65rem" }}>
              Complete Air Conditioning Solutions in Chennai
            </h2>
            <p style={{ color: "#647B85", marginTop: "0.45rem", maxWidth: 620 }}>
              Swipe or use the arrows to explore all 13 residential and commercial AC services.
            </p>
          </div>

          {/* Desktop Carousel Arrow Controls */}
          <div className="carousel-nav-controls" aria-label="Services carousel controls">
            <button
              type="button"
              onClick={() => scrollCarousel("prev")}
              className="carousel-arrow-btn"
              aria-label="Scroll services left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel("next")}
              className="carousel-arrow-btn"
              aria-label="Scroll services right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Single-Row Horizontally Scrollable Category Filter Pills */}
        <div className="service-filter-bar" role="tablist" aria-label="Filter AC services by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? "btn btn-primary filter-pill" : "btn btn-outline filter-pill"}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal Carousel Track (Desktop multi-card row, Mobile ~2.2 cards swipe) */}
        <div
          ref={trackRef}
          className="services-carousel-track"
          tabIndex={0}
          role="region"
          aria-label="KB Cool AC Services horizontal carousel"
          onKeyDown={handleTrackKeyDown}
        >
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
              onLearnMore={(srv) => setModalService(srv)}
            />
          ))}
        </div>

        <p className="carousel-hint">
          Swipe horizontally on mobile or use arrow buttons / keyboard arrows to browse all {filteredServices.length} services.
        </p>

        {/* Accessible Service Detail Modal */}
        {modalService && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalService(null);
            }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(16, 42, 54, 0.72)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1rem",
              zIndex: 120
            }}
          >
            <div className="card" style={{ maxWidth: 540, width: "100%", padding: "1.65rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge-aqua">{modalService.category}</span>
                <button
                  type="button"
                  onClick={() => setModalService(null)}
                  aria-label="Close service details"
                  style={{
                    border: "1px solid #DCECEF",
                    background: "#EAFBFD",
                    color: "#163D4B",
                    borderRadius: "50%",
                    width: 36,
                    height: 36,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer"
                  }}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 id="service-modal-title" style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: "0.75rem" }}>
                {modalService.title}
              </h3>
              <p style={{ color: "#647B85", marginTop: "0.5rem" }}>{modalService.description}</p>
              <ul style={{ marginTop: "1rem", paddingLeft: "1.2rem", color: "#163D4B", fontSize: "0.92rem" }}>
                {modalService.highlights.map((pt) => (
                  <li key={pt} style={{ marginBottom: "0.4rem" }}>
                    {pt}
                  </li>
                ))}
              </ul>
              <div
                style={{
                  marginTop: "1rem",
                  padding: "0.75rem 1rem",
                  background: "#EAFBFD",
                  borderRadius: 12,
                  fontSize: "0.85rem",
                  fontWeight: 600
                }}
              >
                Inspection Charge: Starting from Ã¢â€šÂ¹200 (Any additional charges communicated before service)
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.25rem" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    const title = modalService.title;
                    setModalService(null);
                    onSelectService(title);
                  }}
                >
                  Book Now
                </button>
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  style={{ flex: 1 }}
                  onClick={() =>
                    openDirectWhatsAppChat(
                      `Hello KB Cool AC Service! I would like to know more about ${modalService.title}.`
                    )
                  }
                >
                  <WhatsAppIcon size={18} />
                  <span>WhatsApp Us</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
