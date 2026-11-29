import React from "react";
import { ShieldCheck, IndianRupee, MapPin, Layers, ThumbsUp, Zap } from "lucide-react";
import { WHY_CHOOSE_FEATURES } from "../config/business";

const ICONS = [ShieldCheck, IndianRupee, MapPin, Layers, ThumbsUp, Zap];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-padding section-alt">
      <div className="container">
        <div className="editorial-section-header">
          <span className="editorial-kicker">Why Choose Us</span>
          <h2 className="editorial-heading">Why Choose KB Cool AC Service.</h2>
          <p className="editorial-subtitle">
            Dependable workmanship, transparent inspection pricing, and fast doorstep response across Chennai.
          </p>
        </div>

        <div className="editorial-grid-3">
          {WHY_CHOOSE_FEATURES.map((feat, idx) => {
            const IconComponent = ICONS[idx % ICONS.length];
            return (
              <article key={feat.id} className="editorial-card">
                <div className="editorial-card-head">
                  <span className="editorial-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="editorial-icon-badge">
                    <IconComponent size={20} color="#079DB8" />
                  </div>
                </div>
                <h3 className="editorial-card-title">{feat.title}</h3>
                <p className="editorial-card-text">{feat.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
