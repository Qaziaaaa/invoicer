"use client";
import React from "react";

export default function Features() {
  return (
    <>
      <section id="features" className="section_home-feature">
        <div className="padding-global padding-section-large">
          <div className="container-large">
            <div className="home-feature-wrapper">
              <div className="home-feature-header-wrapper">
                <div className="margin-bottom margin-custom2">
                  <div className="badge-group-wrapper">
                    <div className="text-size-tiny">AI Invoice Generation Powered by Groq</div>
                  </div>
                </div>
                <div className="home-feature-heading">
                  <div className="margin-bottom margin-custom1 mask-wrapper">
                    <h2 className="heading-style-h2 mask-wrapper">
                      Intelligent Invoice Studio with <span className="heading-span">Instant Precision</span>
                    </h2>
                  </div>
                  <div className="text-size-medium text-color-alternate">
                    Build, calculate, and customize itemized client invoices with real-time tax estimation and automated line item totals.
                  </div>
                </div>
              </div>

              {/* Feature 1: Real Invoice Builder Screenshot */}
              <div className="w-layout-grid feature-grid-container">
                <div className="feature-image-wrapper">
                  <div className="dashboard-image-wrapper">
                    <img
                      src="/app-screenshots/invoice-builder.png"
                      loading="lazy"
                      alt="Invoicer Invoice Studio & Line Item Builder"
                      className="feature-image"
                      style={{
                        borderRadius: "16px",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.7)",
                        width: "100%",
                        display: "block"
                      }}
                    />
                  </div>
                  <div className="feature-image-overlay hide-mobile-landscape"></div>
                </div>

                <div id="w-node-_304ebd8d-6ae9-3ec4-dfc4-2ff3e764648f-e7646489" className="feature-content-wrapper">
                  <div className="margin-bottom margin-medium">
                    <div className="badge-group-wrapper">
                      <div className="text-size-tiny">Studio Builder</div>
                    </div>
                  </div>
                  <div className="margin-bottom margin-custom1">
                    <div className="feature-content-heading-wrapper mask-wrapper">
                      <h3 className="heading-style-h3">Itemized Billing, Auto-Tax & Live Subtotals</h3>
                    </div>
                  </div>
                  <div className="margin-bottom margin-medium">
                    <div className="feature-text-content-wrapper">
                      <div className="text-size-small text-color-alternate">
                        Say goodbye to broken spreadsheets. Invoicer dynamically formats multi-currency rates, item descriptions, hourly quantities, and configurable sales tax (VAT/GST). Set custom payment terms, due dates, and client information in one fluid dashboard.
                      </div>
                    </div>
                  </div>
                  <div className="button-group">
                    <a href="/app/create-invoice" className="button is-alternative w-inline-block">
                      <div className="button-text">Try Invoice Studio</div>
                      <div className="button-icon w-embed">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10.4766 6.16591L6.00665 1.69591L7.18498 0.517578L13.6666 6.99924L7.18498 13.4809L6.00665 12.3026L10.4766 7.83258H0.333313V6.16591H10.4766Z" fill="currentColor"/>
                        </svg>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* 3-Column Highlights */}
              <div className="w-layout-grid feature-col3-wrapper">
                <div className="feature-card">
                  <div className="margin-bottom margin-custom1 mask-wrapper">
                    <div className="text-size-large">Instant Natural Language AI</div>
                  </div>
                  <div className="text-size-regular text-color-alternate">
                    Type a prompt like &quot;Bill Acme Corp $2,400 for 30 hours of engineering&quot; and our Groq AI engine extracts every line item, rate, and tax calculation automatically.
                  </div>
                </div>
                <div className="feature-card">
                  <div className="margin-bottom margin-custom1 mask-wrapper">
                    <div className="text-size-large">Multi-Currency & VAT Ready</div>
                  </div>
                  <div className="text-size-regular text-color-alternate">
                    Seamlessly bill international clients in USD ($) and EUR (€) with custom tax rates, discount percentages, and automated compliance calculations.
                  </div>
                </div>
                <div className="feature-card">
                  <div className="margin-bottom margin-custom1 mask-wrapper">
                    <div className="text-size-large">Print-Ready PDF Documents</div>
                  </div>
                  <div className="text-size-regular text-color-alternate">
                    Generate pixel-perfect PDF invoices with embedded corporate branding, official stamps, authorized digital signatures, and direct payment details.
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Feature Section 2: Values & Real Platform Pillars */}
      <section className="section_work-value">
        <div className="padding-global padding-section-large">
          <div className="container-large">
            <div className="work-value-wrapper">
              <div className="work-value-header-wrapper">
                <div className="margin-bottom margin-custom2">
                  <div className="badge-group-wrapper">
                    <div className="text-size-tiny">Full Financial Suite</div>
                  </div>
                </div>
                <div className="margin-bottom margin-custom1">
                  <div className="work-value-heading-wrapper mask-wrapper">
                    <h2 className="heading-style-h2">
                      Designed for Modern <span className="heading-span">Founders & Agencies</span>
                    </h2>
                  </div>
                </div>
                <div className="subheading-wrapper">
                  <div className="text-size-medium text-color-alternate">
                    Everything you need to issue invoices, track receivables, and get paid on time without the administrative headache.
                  </div>
                </div>
              </div>

              <div className="work-value-card-container">
                <div className="w-layout-grid feature-col3-wrapper">
                  <div className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a8488ff884d0fe066c5_value-icon-5.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Real-Time Receivables</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Keep track of settled amounts, outstanding balances, and pending collection rates with live metrics updated on every transaction.
                    </div>
                  </div>

                  <div id="w-node-_74b2c07e-efc3-6545-c8c5-997e6d41510d-6d4150f5" className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a84bcbc9abf01ddb82d_value-icon-6.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Prompt-to-Invoice AI</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Powered by Groq LLM inference, turn client meeting notes or email threads into fully structured, ready-to-send invoices in seconds.
                    </div>
                  </div>

                  <div className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a84a07b11c9469e7b4c_value-icon-1.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Executive Financial Overview</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Gain complete visibility into business cash flows, monthly invoice averages, and historical payment efficiency scores.
                    </div>
                  </div>

                  <div className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a84b5b625f7455b6c8a_value-icon-2.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Business Identity & Branding</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Upload your corporate logo, authorized signature, and official seal. Display tax registration numbers and international banking details.
                    </div>
                  </div>

                  <div className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a8467c7c0487a82ee5e_value-icon-3.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Automated Due Date Tracking</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Stay ahead of aging receivables with automated status tags for Paid, Unpaid, Draft, and Overdue settlements.
                    </div>
                  </div>

                  <div className="feature-card">
                    <div className="margin-bottom margin-medium">
                      <div className="feature-icon">
                        <img src="/planr/66a32a849d911c4c10ad758d_value-icon-4.svg" loading="lazy" alt="" className="feature-icon-image"/>
                      </div>
                    </div>
                    <div className="margin-bottom margin-custom1 mask-wrapper">
                      <div className="text-size-large">Client Directory Ledger</div>
                    </div>
                    <div className="text-size-regular text-color-alternate">
                      Organize client profiles with billing addresses, primary contacts, and complete invoice histories accessible in one click.
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
