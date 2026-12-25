import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./AuthPage.css";
export default function Profile() {
  const { user, setUser, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState({});
  if (loading) return <main>Loading profile…</main>;
  if (!user) return <Navigate to="/login" replace />;
  async function submit(e, kind) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const { username, currentPassword, password, confirm } = Object.fromEntries(
      new FormData(form),
    );
    const fail = (text) => setNotice({ kind, text, error: true });
    if (kind === "password") {
      if (password !== confirm) return fail("The new passwords do not match.");
      if (currentPassword === password)
        return fail("Choose a different password.");
      if (new TextEncoder().encode(password).length > 72)
        return fail("Your new password exceeds 72 bytes.");
    }
    setBusy(true);
    setNotice({});
    try {
      const { data } = await api.patch(
        "/auth/" + kind,
        kind === "profile"
          ? { username: username.trim() }
          : { currentPassword, password },
      );
      setUser(data);
      if (kind === "password") form.reset();
      setNotice({
        kind,
        text: kind === "profile" ? "Username updated." : "Password updated.",
      });
    } catch (err) {
      if (err.response?.status === 401) setUser(null);
      else
        fail(
          err.response?.data?.error ||
            "Could not confirm the update. Check your connection.",
        );
    } finally {
      setBusy(false);
    }
  }
  function message(kind) {
    if (notice.kind === kind)
      return (
        <div
          role={notice.error ? "alert" : "status"}
          style={{ color: notice.error ? "var(--danger)" : "var(--accent-2)" }}
        >
          {notice.text}
        </div>
      );
  }
  return (
    <main className="account-page">
      <section className="account-card">
        <h1>Your profile</h1>
        <p style={{ overflowWrap: "anywhere" }}>
          {user.email}
          <br />
          Joined{" "}
          {new Date(user.createdAt).toLocaleDateString("en-IN", {
            dateStyle: "medium",
          })}
        </p>
        <form onSubmit={(e) => submit(e, "profile")}>
          <label>
            Username
            <input
              name="username"
              required
              defaultValue={user.username}
              autoComplete="username"
              pattern="[a-zA-Z0-9_\-]{3,30}"
              title="3–30 letters, digits, underscores or hyphens"
              disabled={busy}
            />
          </label>
          {message("profile")}
          <button disabled={busy} className="account-primary">
            Save username
          </button>
        </form>
        <Link to="/dashboard">View your typing statistics →</Link>
      </section>
      <section className="account-card" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 700 }}>Change password</h2>
        <form onSubmit={(e) => submit(e, "password")}>
          <input
            type="hidden"
            autoComplete="username"
            value={user.email}
            readOnly
          />
          {Object.entries({
            currentPassword: "Current password",
            password: "New password",
            confirm: "Confirm new password",
          }).map(([name, label]) => (
            <label key={name}>
              {label}
              <input
                type="password"
                name={name}
                required
                minLength={8}
                disabled={busy}
                autoComplete={
                  name === "currentPassword"
                    ? "current-password"
                    : "new-password"
                }
              />
            </label>
          ))}
          <small>Use at least 8 characters for your new password.</small>
          {message("password")}
          <button className="account-primary" disabled={busy}>
            Update password
          </button>
        </form>
      </section>
    </main>
  );
}
