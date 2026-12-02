"use client";
import React from "react";

export default function CTA() {
  return (
    <section className="section_cta">
      <div className="padding-global padding-section-large">
        <div className="container-large">
          <div className="w-layout-grid feature-grid-container">
            <div className="feature-image-wrapper">
              <div className="dashboard-image-wrapper">
                <img
                  alt="Invoicer Official Print-Ready Invoice Document"
                  src="/app-screenshots/invoice-preview.png"
                  loading="lazy"
                  className="feature-image"
                  style={{
                    borderRadius: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 76, 0, 0.1)",
                    width: "100%",
                    display: "block"
                  }}
                />
              </div>
              <div className="feature-image-overlay hide-mobile-landscape"></div>
            </div>

            <div id="w-node-_3005151d-4176-37fc-7d7d-0881ab7cca09-ab7cc9ff" className="cta-content-wrapper">
              <div className="margin-bottom margin-custom1">
                <div className="cta-heading-wrapper-copy">
                  <h2 className="heading-style-h2">
                    Ready to Streamline Your <span className="heading-span">Invoicing Operations?</span>
                  </h2>
                </div>
              </div>
              <div className="margin-bottom margin-medium">
                <div className="feature-text-content-wrapper">
                  <div className="margin-bottom margin-xsmall">
                    <div className="text-size-medium">
                      Join hundreds of growing founders, agencies, and businesses turning raw prompts into paid invoices in seconds.
                    </div>
                  </div>
                  <div className="text-size-small text-color-alternate">
                    Start creating professional, print-ready PDF invoices today with our intelligent Groq AI engine. No credit card required.
                  </div>
                </div>
              </div>
              <div className="button-group">
                <a href="/signup" className="button is-alternative w-inline-block">
                  <div className="button-text">Start Invoicing Free</div>
                  <div className="button-icon w-embed">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.4766 6.16591L6.00665 1.69591L7.18498 0.517578L13.6666 6.99924L7.18498 13.4809L6.00665 12.3026L10.4766 7.83258H0.333313V6.16591H10.4766Z" fill="currentColor"/>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
