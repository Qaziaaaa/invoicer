"use client";

import React, { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is included in the free Starter plan?",
    a: "The free Starter plan gives freelancers and solo founders up to 5 AI-generated invoices per month, 1 reusable business profile, USD/EUR multi-currency support, and instant PDF/print exports.",
  },
  {
    q: "How does AI prompt-to-invoice generation work?",
    a: "Simply describe your work in plain English—like '10 hours of web development for Acme Corp at $120/hr, due in 14 days'—and our Groq AI engine parses line items, calculates totals, taxes, and due dates automatically in under a second.",
  },
  {
    q: "Can I add my own company logo, stamp, and signature?",
    a: "Yes! Set up your Business Profile once with your logo, authorized signature, tax ID, and contact details. Every invoice you create automatically inherits your branding.",
  },
  {
    q: "Which currencies and tax rules are supported?",
    a: "Invoicer natively supports USD ($) and EUR (€) with configurable tax percentages (sales tax, VAT, or GST) applied cleanly to every invoice subtotal.",
  },
  {
    q: "Is my client and billing data secure?",
    a: "Yes. All accounts are protected with encrypted passwords and JWT session authentication, and your invoices are persisted securely in MongoDB.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="section_faq">
      <div className="padding-global padding-section-large">
        <div className="container-large">
          <div className="w-layout-grid faq-wrapper">
            <div className="faq-header-wrapper">
              <div className="margin-bottom margin-small">
                <h2 className="heading-style-h2">
                  Frequently Asked <span className="heading-span">Question</span>
                </h2>
              </div>
              <div className="text-size-medium text-color-alternate">
                Everything you need to know about AI-powered invoicing, billing workflows, and plans.
              </div>
            </div>

            <div className="faq_list">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={idx} className="faq_accordion">
                    <div
                      className="faq_question"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpenIdx(isOpen ? -1 : idx);
                        }
                      }}
                    >
                      <div className="text-size-medium text-weight-medium">{item.q}</div>
                      <div
                        className="faq_icon-wrapper"
                        style={{
                          transform: isOpen ? "rotate(0deg)" : "rotate(45deg)",
                          transition: "transform 0.25s ease",
                        }}
                      >
                        <div className="faq-icon w-embed">
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M9.63704 9.20632L9.3173 9.52607C9.14069 9.70268 8.85437 9.70273 8.67776 9.52611L5.0003 5.84866L1.32284 9.52611C1.14628 9.70268 0.859916 9.70268 0.683302 9.52607L0.363557 9.20632C0.186944 9.02971 0.186943 8.74335 0.363509 8.56678L4.04097 4.88932L0.363528 1.21188C0.18692 1.03527 0.186929 0.748923 0.363543 0.572309L0.683288 0.252564C0.859902 0.0759506 1.14625 0.0759417 1.32286 0.252549L5.0003 3.92999L8.67774 0.252549C8.85435 0.0759417 9.1407 0.0759506 9.31731 0.252564L9.63706 0.572309C9.81367 0.748923 9.81368 1.03527 9.63707 1.21188L5.95963 4.88932L9.63709 8.56678C9.81366 8.74335 9.81366 9.02971 9.63704 9.20632Z"
                              fill="currentColor"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {isOpen && (
                      <div className="faq_answer" style={{ paddingBottom: "1.25rem" }}>
                        <div className="faq_content">
                          <div className="text-size-small text-color-alternate">{item.a}</div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
