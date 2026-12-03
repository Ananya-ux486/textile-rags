import React from "react";
import useHorizontalCarousel from "../hooks/useHorizontalCarousel.js";
import "./DiscoverRange.css";

const categories = {
  "Used clothing & footwear": {
    description: "Graded clothing and footwear, ready for resale and reuse.",
    icon: <path d="m8 4 4-2 4 2 5 3-3 5-3-2v12H9V10l-3 2-3-5 5-3Z" />,
  },
  "Industrial rags": {
    description: "Dependable wiping textiles for professional and industrial use.",
    icon: <><path d="M4 5h16v14H4z" /><path d="m7 9 3 3 3-3 4 4" /></>,
  },
  "Recycling materials": {
    description: "Textile offcuts sorted for responsible recycling and reuse.",
    icon: <><path d="M7 7h5V3L7 8l5 5V9a5 5 0 0 1 5 5" /><path d="M17 17h-5v4l5-5-5-5v4a5 5 0 0 1-5-5" /></>,
  },
  "Healthcare textiles": {
    description: "Quality linens for healthcare, hospitality, and daily care.",
    icon: <><path d="M12 3v18M3 12h18" /></>,
  },
  Packaging: {
    description: "Flexible bale sizes and packing options for wholesale orders.",
    icon: <><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7M12 11v10" /></>,
  },
};

const imageIds = [2, 7, 14, 16, 17];

export default function DiscoverRange({ groups, gotoProducts, ProductPhoto }) {
  const { trackRef, move, interactionProps } = useHorizontalCarousel(5200);

  return (
    <section className="section container-xl discover-section">
      <div className="carousel-heading">
        <div>
          <div className="eyebrow">DISCOVER OUR RANGE</div>
          <h2>Materials for a second life.</h2>
        </div>
        <div className="carousel-controls">
          <button type="button" aria-label="Previous categories" onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Next categories" onClick={() => move(1)}>›</button>
        </div>
      </div>
      <div
        className="carousel-track discover-track"
        ref={trackRef}
        role="region"
        aria-label="Product categories"
        {...interactionProps}
      >
        {groups.map((group, index) => {
          const category = categories[group] || categories.Packaging;

          return (
            <div className="discover-slide" key={group}>
              <button className="categorytile discovery-tile" onClick={() => gotoProducts(group)}>
                <ProductPhoto id={imageIds[index]} alt={group} />
                <span className="discovery-overlay">
                  <span className="discovery-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      {category.icon}
                    </svg>
                  </span>
                  <strong className="discovery-title">{group}</strong>
                  <span className="discovery-description">{category.description}</span>
                  <span className="discovery-action">
                    <span>View products</span>
                    <span className="discovery-arrow" aria-hidden="true">↗</span>
                  </span>
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
