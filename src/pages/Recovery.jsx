import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./AuthPage.css";

export default function Recovery({ reset = false }) {
  const { hash } = useLocation();
  return <RecoveryForm key={hash} reset={reset} token={hash.slice(1)} />;
}
function RecoveryForm({ reset, token }) {
  const { loading, setUser } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const invalid = reset && !/^[a-f0-9]{64}$/.test(token);
  async function submit(e) {
    e.preventDefault();
    if (busy || invalid || loading) return;
    const form = new FormData(e.currentTarget);
    const password = form.get("password");
    if (reset && password !== form.get("confirm"))
      return setError("Passwords do not match.");
    if (reset && new TextEncoder().encode(password).length > 72)
      return setError("Password exceeds 72 bytes.");
    setBusy(true);
    setError("");
    try {
      if (reset) {
        await api.post("/auth/reset-password", { token, password });
        setUser(null);
        navigate("/login", { replace: true, state: { passwordReset: true } });
      } else {
        await api.post("/auth/forgot-password", {
          email: form.get("email").trim(),
        });
        setSent(true);
      }
    } catch (err) {
      const status = err.response?.status;
      setError(
        status === 503
          ? "Email service unavailable. Please try again later."
          : err.response?.data?.error ||
              "Could not reach KeyFlow. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="account-page">
      <section className="account-card">
        <h1>
          {sent
            ? "Check your inbox"
            : reset
              ? "Set a new password"
              : "Forgot password?"}
        </h1>
        {invalid ? (
          <p role="alert">
            This link is incomplete. Open the full link in your email or request
            another one.
          </p>
        ) : sent ? (
          <>
            <p role="status">
              If the address is registered, look for a reset email from KeyFlow.
              The link expires in 15 minutes. Check your spam folder too.
            </p>
            <button className="account-primary" onClick={() => setSent(false)}>
              Try another email
            </button>
          </>
        ) : (
          <>
            <p>
              {reset
                ? "Use at least 8 characters. After saving, log in again."
                : "Enter the email you used to sign up for KeyFlow."}
            </p>
            <form onSubmit={submit}>
              {reset ? (
                <>
                  <label>
                    New password
                    <input
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                  </label>
                  <label>
                    Confirm password
                    <input
                      name="confirm"
                      type="password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                  </label>
                </>
              ) : (
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={254}
                  />
                </label>
              )}
              {error && <div role="alert">{error}</div>}
              <button className="account-primary" disabled={loading || busy}>
                {busy
                  ? "Please wait…"
                  : reset
                    ? "Save password"
                    : "Send reset link"}
              </button>
            </form>
          </>
        )}
        {reset && (
          <p>
            <Link to="/forgot-password">Request a new link</Link>
          </p>
        )}
        <div style={{ marginTop: 18 }}>
          <Link to="/login">Back to login</Link>
        </div>
      </section>
    </main>
  );
}
