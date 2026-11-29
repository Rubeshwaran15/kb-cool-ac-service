import React, { useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { CUSTOMER_REVIEWS } from "../config/business";

export default function Reviews() {
  const trackRef = useRef(null);

  const scrollReviews = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.75, 300);
    track.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth"
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollReviews("next");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollReviews("prev");
    }
  };

  return (
    <section id="reviews" className="section-padding section-alt">
      <div className="container">
        <div className="services-header-row">
          <div>
            <span className="editorial-kicker">Customer Testimonials</span>
            <h2 className="editorial-heading">What Our Customers Say.</h2>
            <p className="editorial-subtitle">
              Trusted by homeowners and businesses across Chennai for prompt doorstep AC servicing, deep cleaning, gas charging, and repairs.
            </p>
          </div>

          <div className="carousel-nav-controls" aria-label="Customer reviews carousel controls">
            <button
              type="button"
              onClick={() => scrollReviews("prev")}
              className="carousel-arrow-btn"
              aria-label="Scroll reviews left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews("next")}
              className="carousel-arrow-btn"
              aria-label="Scroll reviews right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="reviews-carousel-track"
          tabIndex={0}
          role="region"
          aria-label="Customer reviews horizontal carousel"
          onKeyDown={handleKeyDown}
        >
          {CUSTOMER_REVIEWS.map((rev, idx) => (
            <article key={rev.id} className="editorial-card review-carousel-card">
              <div>
                <div className="review-card-top">
                  <span className="editorial-index">
                    {String(idx + 1).padStart(2, "0")} &nbsp;/&nbsp; {rev.serviceTag}
                  </span>
                  <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={15} fill="#079DB8" stroke="#079DB8" />
                    ))}
                  </div>
                </div>
                <p className="review-quote">"{rev.reviewText}"</p>
              </div>

              <div className="review-author">
                <div className="review-avatar" aria-hidden="true">
                  {rev.initials}
                </div>
                <div>
                  <strong className="review-author-name">{rev.customerName}</strong>
                  <span className="review-author-loc">{rev.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="carousel-hint">
          Swipe horizontally or use arrows to read all {CUSTOMER_REVIEWS.length} customer reviews.
        </p>
      </div>
    </section>
  );
}
