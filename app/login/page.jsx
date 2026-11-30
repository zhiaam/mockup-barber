"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, AlertCircle, CheckCircle2, Scissors } from "lucide-react";
import { authenticateStaff } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await authenticateStaff(email, password);

      if (!res.success) {
        setErrorMessage(res.message || "Invalid credentials. Please try again.");
        setLoading(false);
        return;
      }

      setSuccessMessage(`Welcome, ${res.user.name}! Redirecting...`);

      setTimeout(() => {
        if (res.user.role === "employee") {
          router.push("/dashboard/bookings");
        } else {
          router.push("/dashboard");
        }
      }, 700);
    } catch (err) {
      console.error("Login error:", err);
      setErrorMessage("Authentication failed. Please check your credentials.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-primary">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-24">
        {/* Glow */}
        <div className="absolute left-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-[-100px] right-[-100px] h-[300px] w-[300px] rounded-full bg-accent/10 blur-[120px]" />

        {/* Card */}
        <div className="relative z-10 w-full max-w-[480px] overflow-hidden rounded-3xl border border-white/10 bg-primary p-8 md:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.35)] text-white">
          <div className="absolute left-0 top-0 h-1 w-full bg-accent" />

          {/* Brand Icon & Heading */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent border border-accent/20">
              <Scissors size={26} />
            </div>

            <span className="mb-3 inline-block border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[3px] text-accent">
              Internal Staff Portal
            </span>

            <h1 className="mb-2 text-3xl font-black uppercase text-white">
              Staff Login
            </h1>

            <p className="text-sm text-gray-400">
              Authorized access for barbershop managers and employees.
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs font-semibold text-red-400 animate-in fade-in">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-xs font-semibold text-green-400 animate-in fade-in">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-gray-300">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@gmail.com"
                  className="h-[52px] w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-gray-300">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-[52px] w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-12 text-sm text-white placeholder:text-gray-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-accent"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[54px] w-full items-center justify-center rounded-xl bg-accent text-xs font-bold uppercase tracking-[2px] text-primary transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(193,154,107,0.35)] disabled:opacity-60"
            >
              {loading ? "Authenticating..." : "Login To Dashboard"}
            </button>
          </form>

          {/* Back Link */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <Link
              href="/"
              className="text-xs font-semibold uppercase tracking-[1.5px] text-gray-400 hover:text-accent transition-colors"
            >
              ← Back To Website
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}