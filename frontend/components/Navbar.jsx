"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SignedIn, SignedOut } from "@/context/AuthContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div role="banner" className="navbar w-nav">
      <div className="padding-global padding-section-navbar">
        <div className="container-large">
          <div className="navbar-wrapper">
            <div className="navbar-left">
              <Link href="/" className="logo-wrapper w-nav-brand">
                <img
                  src="/invoicer-logo.svg"
                  loading="lazy"
                  alt="Invoicer"
                  className="logo-image"
                  style={{ height: "24px", width: "auto" }}
                />
              </Link>
              <nav
                role="navigation"
                className={`navlink-wrap w-nav-menu ${mobileOpen ? "w--nav-menu-open" : ""}`}
                style={mobileOpen ? { display: "flex", flexDirection: "column", position: "absolute", top: "100%", left: "1rem", right: "1rem", zIndex: 50 } : undefined}
              >
                <a href="#features" onClick={() => setMobileOpen(false)} className="navlink w-nav-link">
                  Features
                </a>
                <a href="#pricing" onClick={() => setMobileOpen(false)} className="navlink w-nav-link">
                  Pricing
                </a>
                <a href="#faq" onClick={() => setMobileOpen(false)} className="navlink w-nav-link">
                  FAQ
                </a>
                <SignedOut>
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="navlink w-nav-link">
                    Log in
                  </Link>
                </SignedOut>
                <SignedIn>
                  <Link href="/app/dashboard" onClick={() => setMobileOpen(false)} className="navlink w-nav-link">
                    Dashboard
                  </Link>
                </SignedIn>
              </nav>
            </div>

            <div className="navbar-right-group">
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="menu-button w-nav-button"
                aria-label="Toggle Menu"
                style={{ background: "transparent", border: "none", cursor: "pointer" }}
              >
                <div className="hamburger-icon w-embed">
                  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 9H23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1 1H23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1 17H23" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </button>

              <div className="navbar-right-button-wrapper hide-mobile-portrait">
                <SignedOut>
                  <Link href="/signup" className="button is-alternative w-inline-block">
                    <div className="button-text">Get Started Free</div>
                    <div className="button-icon w-embed">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10.4766 6.16591L6.00665 1.69591L7.18498 0.517578L13.6666 6.99924L7.18498 13.4809L6.00665 12.3026L10.4766 7.83258H0.333313V6.16591H10.4766Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </Link>
                </SignedOut>
                <SignedIn>
                  <Link href="/app/invoices" className="button is-alternative w-inline-block">
                    <div className="button-text">Create with AI</div>
                    <div className="button-icon w-embed">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10.4766 6.16591L6.00665 1.69591L7.18498 0.517578L13.6666 6.99924L7.18498 13.4809L6.00665 12.3026L10.4766 7.83258H0.333313V6.16591H10.4766Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </Link>
                </SignedIn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
