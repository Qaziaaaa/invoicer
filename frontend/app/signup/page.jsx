"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "../planr.css";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setSubmitting(true);
    const result = await register(form);
    setSubmitting(false);
    if (result.ok) {
      router.replace("/app/dashboard");
    } else {
      setError(result.error || "Registration failed");
    }
  };

  return (
    <div className="planr-site">
      <div className="page-wrapper">
        <Navbar />
        <main className="main-wrapper">
          <div className="section_form">
            <div className="padding-global padding-section-sign-up">
              <div className="container-small">
                <div className="form-wrapper">
                  <div className="sign-up-form-wrapper">
                    <div className="login-form-heading-wrapper">
                      <h1 className="heading-style-h2">
                        Create Your <span className="heading-span">Account</span>
                      </h1>
                    </div>

                    <div className="w-form">
                      <form onSubmit={onSubmit}>
                        {error && (
                          <div
                            style={{
                              marginBottom: "1rem",
                              padding: "0.75rem 1rem",
                              borderRadius: "0.75rem",
                              backgroundColor: "rgba(255, 76, 0, 0.14)",
                              border: "1px solid rgba(255, 76, 0, 0.45)",
                              color: "#ffb499",
                              fontSize: "0.875rem",
                              textAlign: "center",
                            }}
                          >
                            {error}
                          </div>
                        )}

                        <div className="text-input-field-group">
                          <input
                            className="form-input w-input"
                            maxLength={256}
                            name="name"
                            placeholder="Full Name"
                            type="text"
                            id="name"
                            autoComplete="name"
                            required
                            value={form.name}
                            onChange={onChange}
                          />
                          <input
                            className="form-input w-input"
                            maxLength={256}
                            name="email"
                            placeholder="Email"
                            type="email"
                            id="email"
                            autoComplete="email"
                            required
                            value={form.email}
                            onChange={onChange}
                          />
                          <input
                            className="form-input w-input"
                            maxLength={256}
                            name="password"
                            placeholder="Password (min. 8 characters)"
                            type="password"
                            id="password"
                            autoComplete="new-password"
                            required
                            value={form.password}
                            onChange={onChange}
                          />
                          <button
                            type="submit"
                            disabled={submitting}
                            className="button w-button"
                            style={{ cursor: submitting ? "wait" : "pointer", opacity: submitting ? 0.7 : 1 }}
                          >
                            {submitting ? "Creating account..." : "Sign Up"}
                          </button>
                        </div>

                        <div className="form-text-link-wrapper" style={{ marginTop: "1.5rem" }}>
                          <div className="form-text-link">
                            Already have an account?{" "}
                            <Link
                              href="/login"
                              className="form-text-link"
                              style={{ color: "#ff4c00", fontWeight: 600 }}
                            >
                              Login
                            </Link>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-background-decor">
              <img
                src="/planr/66a1f56335569d7cf527c5bc_planr-hero-decor.png"
                loading="lazy"
                alt=""
                className="home_hero-background-decor"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
