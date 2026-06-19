"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function SignupForm() {
  const router = useRouter();

  const { signup, googleLogin } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await signup(email, password);

      router.replace("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }

    setLoading(false);
  }

  async function handleGoogleSignup() {
    try {
      await googleLogin();

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <h1 className="text-center text-4xl font-black">
        Create Account
      </h1>

      <p className="mt-3 text-center text-slate-400">
        Join Verdant and start your sustainability journey.
      </p>

      {error && (
        <div className="mt-6 rounded-xl bg-red-500/10 p-4 text-red-400">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSignup}
        className="mt-8 space-y-5"
      >

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl bg-slate-900 p-4 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl bg-slate-900 p-4 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl bg-slate-900 p-4 outline-none"
        />

        <button
          disabled={loading}
          className="w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 p-4 font-bold text-slate-900"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>

      <div className="my-6 text-center text-slate-500">
        OR
      </div>

      <button
        onClick={handleGoogleSignup}
        className="w-full rounded-xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10"
      >
        Continue with Google
      </button>

      <p className="mt-8 text-center text-slate-400">
        Already have an account?
        <a
          href="/login"
          className="ml-2 text-emerald-400"
        >
          Login
        </a>
      </p>
    </div>
  );
}