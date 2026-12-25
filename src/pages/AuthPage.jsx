import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./AuthPage.css";

export default function AuthPage({ signupMode = false }) {
  const { state } = useLocation();
  const { user, loading, signup, login } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  if (loading) return <main role="status">Checking your session…</main>;
  if (user) return <Navigate to="/" replace />;
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const email = form.get("email").trim(),
      password = form.get("password");
    if (new TextEncoder().encode(password).length > 72) {
      setError("Password exceeds the 72-byte limit.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      if (signupMode)
        await signup(form.get("username").trim(), email, password);
      else await login(email, password);
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Could not reach KeyFlow. Check your connection and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="account-page">
      <section className="account-card">
        <h1>{signupMode ? "Create your account" : "Welcome back"}</h1>
        {!signupMode && state?.passwordReset && (
          <p role="status">Password updated. Log in with your new password.</p>
        )}
        <p>
          {signupMode
            ? "Save your results and track your personal bests."
            : "Log in to save your typing results."}
        </p>
        <form onSubmit={submit}>
          {signupMode && (
            <label>
              Username
              <input
                name="username"
                autoComplete="username"
                required
                pattern="[a-zA-Z0-9_\-]{3,30}"
                title="3–30 letters, numbers, underscores or hyphens"
              />
              <small>3–30 letters, numbers, underscores or hyphens</small>
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={signupMode ? "new-password" : "current-password"}
              minLength={8}
              required
            />
            {signupMode && <small>At least 8 characters</small>}
          </label>
          {!signupMode && <Link to="/forgot-password">Forgot password?</Link>}
          {error && <div role="alert">{error}</div>}
          <button className="account-primary" disabled={busy}>
            {busy ? "Please wait…" : signupMode ? "Create account" : "Log in"}
          </button>
        </form>
        <p>
          {signupMode ? "Already have an account? " : "New to KeyFlow? "}
          <Link to={signupMode ? "/login" : "/signup"}>
            {signupMode ? "Log in" : "Sign up"}
          </Link>
        </p>
        <Link to="/">Continue as guest</Link>
      </section>
    </main>
  );
}
