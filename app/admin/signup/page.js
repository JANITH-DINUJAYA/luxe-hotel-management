'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminSignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handle = (e) => {
    setForm((p) => ({
      ...p,
      [e.target.name]: e.target.value
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Server error");

      alert(data.message);

      // ✅ REDIRECT FIX
      router.push("/admin/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card animate-fade-up">
        <p className="admin-login-logo">
          Luxe<span>Stay</span>
        </p>

        <p className="admin-login-sub">
          Create your admin account
        </p>

        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'1.25rem' }}>

          <div>
            <label className="admin-form-label">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handle}
              required
              className="admin-form-input"
              placeholder="Email"
            />
          </div>

          <div>
            <label className="admin-form-label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handle}
              required
              className="admin-form-input"
              placeholder="Password"
            />
          </div>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-gold">
            {loading ? "Creating..." : "Create Admin →"}
          </button>

        </form>
      </div>
    </div>
  );
}