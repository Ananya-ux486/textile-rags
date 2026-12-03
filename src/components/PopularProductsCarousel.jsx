import React from "react";
import useHorizontalCarousel from "../hooks/useHorizontalCarousel.js";
import "./PopularProductsCarousel.css";

export default function PopularProductsCarousel({ products, gotoProducts, ProductPhoto }) {
  const { trackRef, move, interactionProps } = useHorizontalCarousel();

  return (
    <section className="section container-xl popular-section">
      <div className="carousel-heading">
        <div>
          <div className="eyebrow">WHOLESALE COLLECTION</div>
          <h2>Popular products</h2>
        </div>
        <div className="carousel-controls">
          <button type="button" aria-label="Previous products" onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Next products" onClick={() => move(1)}>›</button>
        </div>
      </div>
      <div
        className="carousel-track popular-track"
        ref={trackRef}
        role="region"
        aria-label="Popular products"
        {...interactionProps}
      >
        {products.map(product => (
          <div className="popular-slide" key={product.id}>
            <button className="categorytile popular-tile" onClick={() => gotoProducts(product.category)}>
              <ProductPhoto id={product.id} alt={product.name} />
              <strong>{product.name} →</strong>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
