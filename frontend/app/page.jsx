"use client";

import React from "react";
import "./planr.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="planr-site">
      <div className="page-wrapper">
        <Navbar />
        <main className="main-wrapper">
          <Hero />
          <Features />
          <Testimonials />
          <Pricing />
          <FAQ />
          <CTA />
          <Footer />
        </main>
      </div>
    </div>
  );
}
