"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const HOST = { email: "admin@fentystore.com", password: "fenty2024!" };

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));

    if (email === HOST.email && password === HOST.password) {
      sessionStorage.setItem("host_auth", "1");
      router.push("/dashboard");
      return;
    }

    setError("Email or password is incorrect. Please try again.");
    setLoading(false);
  };

  const inputStyle = {
    background: "var(--surface-2)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: "var(--bg)" }}>
      {/* Announcement bar */}
      <div
        className="fixed top-0 left-0 right-0 text-center py-2.5 text-xs tracking-widest uppercase z-50"
        style={{ background: "var(--announcement-bg)", color: "#FFF" }}
      >
        Local Pickup &amp; Delivery · Pay with Cash at Collection
      </div>

      <div className="w-full max-w-md" style={{ animation: "fadeUp 0.55s ease both" }}>
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/">
            <span
              className="cursor-pointer select-none"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(24px, 3vw, 34px)",
                fontWeight: 300,
                letterSpacing: "0.2em",
                color: "var(--text)",
              }}
            >
              GLAMOUR
            </span>
          </Link>
        </div>

        {/* Card */}
        <div
          className="p-8 lg:p-10"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
          }}
        >
          <h1
            className="text-2xl mb-2"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--text)" }}
          >
            Sign In
          </h1>
          <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
            Welcome back. Sign in to your account.
          </p>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3.5 text-sm"
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              />
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase mb-2" style={{ color: "var(--text-muted)" }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 pr-12 text-sm"
                  style={inputStyle}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "var(--text)")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ color: "var(--text-muted)" }} aria-label={showPw ? "Hide" : "Show"}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 text-sm" style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", color: "#DC2626" }} role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-3 w-full py-4 font-medium text-xs tracking-widest uppercase cursor-pointer transition-all duration-300 mt-2"
              style={{ background: "var(--text)", color: "var(--surface)", opacity: loading ? 0.75 : 1 }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin inline-block" />
                  Signing in…
                </span>
              ) : (
                <>Sign In <ArrowRight size={14} /></>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button className="text-xs cursor-pointer" style={{ color: "var(--text-muted)" }}>
              Forgot password?
            </button>
          </div>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: "var(--text-muted)" }}>
          Don&apos;t have an account?{" "}
          <Link href="/shop" className="underline" style={{ color: "var(--text)" }}>Continue shopping</Link>
        </p>
      </div>
    </div>
  );
}
