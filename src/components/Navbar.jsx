import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, loading, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function signOut() {
    setBusy(true);
    setError("");
    try {
      await logout();
    } catch {
      setError("Could not log out. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <header>
      <div className="nav-inner">
        <Link className="logo" to="/">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient
                id="pencilGrad"
                x1="0"
                y1="0"
                x2="24"
                y2="24"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0" stopColor="#7c5cff" />
                <stop offset="1" stopColor="#34e2c4" />
              </linearGradient>
            </defs>
            <path
              d="M14.5 3.5 20 9l-2 2-1.2-1.2-6.9 6.9a2 2 0 0 1-1.13.56l-3.4.5.5-3.4a2 2 0 0 1 .56-1.13l6.9-6.9L12.1 5.5l2-2Z"
              stroke="url(#pencilGrad)"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M4 20h5"
              stroke="url(#pencilGrad)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="wordmark">
            Key<span className="wordmark-grad">Flow</span>
          </span>
        </Link>
        <nav className="account-nav" aria-label="Account">
          {loading ? (
            <span>Loading…</span>
          ) : user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link
                to="/profile"
                className="account-name"
                title={user.username}
              >
                {user.username}
              </Link>
              <button disabled={busy} onClick={signOut}>
                {busy ? "Logging out…" : "Log out"}
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link className="account-primary" to="/signup">
                Sign up
              </Link>
            </>
          )}
          {error && <span role="alert">{error}</span>}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
