"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import "../planr.css";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const redirectTo = searchParams.get("from") || "/app/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const result = await login(form);
    setSubmitting(false);
    if (result.ok) {
      router.replace(redirectTo);
    } else {
      setError(result.error || "Invalid email or password.");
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
                        Nice to Have <span className="heading-span">You Back!</span>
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
                            placeholder="Password"
                            type="password"
                            id="password"
                            autoComplete="current-password"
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
                            {submitting ? "Please wait..." : "Login"}
                          </button>
                        </div>

                        <div className="form-text-link-wrapper" style={{ marginTop: "1.5rem" }}>
                          <div className="form-text-link">
                            Don&apos;t have an account?{" "}
                            <Link
                              href="/signup"
                              className="form-text-link"
                              style={{ color: "#ff4c00", fontWeight: 600 }}
                            >
                              Sign up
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

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="planr-site" style={{ padding: "2rem" }}>
          Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
