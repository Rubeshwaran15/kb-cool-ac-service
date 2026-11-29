import React from "react";

export default function ServiceCard({ service, onSelectService, onLearnMore }) {
  return (
    <article className="service-carousel-card card">
      <div className="service-card-media">
        <img
          src={service.image}
          alt={`${service.title} - KB Cool AC Service Chennai`}
          loading="lazy"
          width="520"
          height="390"
        />
      </div>

      <div className="service-card-body">
        <div className="service-card-meta">{service.category}</div>
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-desc">{service.description}</p>
      </div>

      <div className="service-card-actions">
        <button
          type="button"
          onClick={() => onLearnMore(service)}
          className="btn btn-outline service-card-btn"
        >
          Learn More
        </button>
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className="btn btn-primary service-card-btn"
        >
          Book Now
        </button>
      </div>
    </article>
  );
}
