import React, { useState } from "react";

export default function RFQ({ mail, products, groups }) {
  const [container, setContainer] = useState("20FT");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = Array.from(f).map(([k, v]) => k + ": " + v).join("\n");
    mail("RFQ – Bulk Quote Request", body);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="section container-xl rfq-thanks">
        <div className="rfq-thanks-inner">
          <div className="rfq-thanks-icon">✓</div>
          <h2>Thank you for your request!</h2>
          <p>Your email client will open with the details. We'll get back to you with the best quote shortly.</p>
          <button className="cta" onClick={() => setSubmitted(false)}>Submit another request</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section rfq-section">
      <div className="container-xl">
        <div className="rfq-header">
          <div className="eyebrow">GET A PRICE</div>
          <h2>Request For Quotation</h2>
          <p className="muted">Fill in your requirements and we will get back to you with the best quote.</p>
        </div>

        <form className="rfq-form" onSubmit={handleSubmit}>
          <div className="rfq-grid">

            {/* Full Name */}
            <div className="rfq-field">
              <label htmlFor="rfq-name">Full Name <span className="req">*</span></label>
              <input id="rfq-name" name="Full Name" required placeholder="Enter your full name" />
            </div>

            {/* Product Category */}
            <div className="rfq-field">
              <label htmlFor="rfq-category">Product Category <span className="req">*</span></label>
              <select id="rfq-category" name="Product Category" required>
                <option value="">Select category</option>
                {groups.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Company Name */}
            <div className="rfq-field">
              <label htmlFor="rfq-company">Company Name <span className="req">*</span></label>
              <input id="rfq-company" name="Company Name" required placeholder="Enter your company name" />
            </div>

            {/* Product / Grade */}
            <div className="rfq-field">
              <label htmlFor="rfq-product">Product / Grade <span className="req">*</span></label>
              <input id="rfq-product" name="Product / Grade" required placeholder="Enter product / grade" />
            </div>

            {/* Phone Number */}
            <div className="rfq-field">
              <label htmlFor="rfq-phone">Phone Number <span className="req">*</span></label>
              <input id="rfq-phone" name="Phone Number" type="tel" required placeholder="Enter your phone" />
            </div>

            {/* Packaging */}
            <div className="rfq-field">
              <label htmlFor="rfq-packaging">Packaging</label>
              <input id="rfq-packaging" name="Packaging" placeholder="Enter packaging (Bales, Bags etc.)" />
            </div>

            {/* Container Type */}
            <div className="rfq-field">
              <label>Container Type <span className="req">*</span></label>
              <div className="rfq-radios">
                <label className={`rfq-radio-label${container === "20FT" ? " active" : ""}`}>
                  <input
                    type="radio"
                    name="Container Type"
                    value="20FT Container"
                    checked={container === "20FT"}
                    onChange={() => setContainer("20FT")}
                    required
                  />
                  20FT Container
                </label>
                <label className={`rfq-radio-label${container === "40FT" ? " active" : ""}`}>
                  <input
                    type="radio"
                    name="Container Type"
                    value="40FT Container"
                    checked={container === "40FT"}
                    onChange={() => setContainer("40FT")}
                  />
                  40FT Container
                </label>
              </div>
            </div>

            {/* Quantity */}
            <div className="rfq-field">
              <label htmlFor="rfq-qty">Quantity <span className="req">*</span></label>
              <input id="rfq-qty" name="Quantity" required placeholder="Enter quantity" />
            </div>

            {/* Destination Country */}
            <div className="rfq-field rfq-full">
              <label htmlFor="rfq-country">Destination Country <span className="req">*</span></label>
              <input id="rfq-country" name="Destination Country" required placeholder="Enter destination country" />
            </div>

            {/* Message */}
            <div className="rfq-field rfq-full">
              <label htmlFor="rfq-message">Message</label>
              <textarea id="rfq-message" name="Message" placeholder="Any additional requirements or notes…" />
            </div>

          </div>

          <div className="rfq-submit">
            <button className="cta rfq-btn" type="submit">Submit Request ↗</button>
          </div>
        </form>
      </div>
    </section>
  );
}
