import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "./Dashboard.css";

const modes = {
  english: "English",
  cpp: "C++",
  java: "Java",
  python: "Python",
};
const times = [15, 30, 60, 120];
const fmt = (n) => (n == null ? "—" : Number(n.toFixed(1)));
const day = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
export default function Dashboard() {
  const { loading, user } = useAuth();
  if (loading) return <main>Checking session…</main>;
  return user ? <Report key={user.id} /> : <Navigate to="/login" replace />;
}
function Trend({ daily }) {
  const [metric, setMetric] = useState("avgWpm");
  const rows = daily.slice(-14);
  const speed = metric === "avgWpm";
  const max = speed ? Math.max(1, ...rows.map((r) => r.avgWpm)) : 100;
  return (
    <section>
      <div className="kf-row">
        <h2>Daily averages</h2>
        <select
          aria-label="Chart metric"
          value={metric}
          onChange={(e) => setMetric(e.target.value)}
        >
          <option value="avgWpm">WPM</option>
          <option value="avgAccuracy">Accuracy</option>
        </select>
      </div>
      <p>
        Last {rows.length}{" "}
        {rows.length === 1 ? "practice day" : "practice days"} · India time
      </p>
      <div className="kf-scroll">
        <div className="kf-chart">
          {rows.map((r) => (
            <div key={r._id} title={r._id}>
              <b>
                {fmt(r[metric])}
                {!speed && "%"}
              </b>
              <i
                style={{
                  height: Math.max(1, (r[metric] / max) * 105),
                  background: speed
                    ? "linear-gradient(#a694ff,#6847ec)"
                    : "linear-gradient(#51ead3,#16847a)",
                }}
              />
              <small>{day(r._id)}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Report() {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState(null);
  const [filters, setFilters] = useState({
    page: 1,
    sort: "completedAt",
    order: "desc",
  });
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const c = new AbortController();
    setHistory(null);
    setError("");
    api
      .get("/test/history", {
        params: { ...filters, limit: 10 },
        signal: c.signal,
      })
      .then((r) => {
        if (!c.signal.aborted) setHistory(r.data);
      })
      .catch(() => {
        if (!c.signal.aborted) setError("Could not load history.");
      });
    return () => c.abort();
  }, [filters, refresh]);
  useEffect(() => {
    const c = new AbortController();
    api
      .get("/test/stats", { signal: c.signal })
      .then((r) => {
        if (!c.signal.aborted) setStats(r.data);
      })
      .catch(() => {
        if (!c.signal.aborted) setError("Could not load statistics.");
      });
    return () => c.abort();
  }, [refresh]);
  async function remove(id) {
    if (
      !window.confirm("Permanently delete this run and update your statistics?")
    )
      return;
    setBusy(true);
    try {
      await api.delete("/test/" + id);
      if (history.items.length === 1 && filters.page > 1)
        setFilters({ ...filters, page: filters.page - 1 });
      setRefresh((n) => n + 1);
    } catch {
      setError("Could not confirm deletion. Refresh to check your history.");
    } finally {
      setBusy(false);
    }
  }
  function filter(key, label, options) {
    return (
      <select
        disabled={busy}
        aria-label={label}
        value={filters[key] ?? ""}
        onChange={(e) =>
          setFilters({
            ...filters,
            page: 1,
            [key]: e.target.value || undefined,
          })
        }
      >
        {Object.entries(options).map(([k, v]) => (
          <option key={k} value={k}>
            {v}
          </option>
        ))}
      </select>
    );
  }
  const o = stats?.overall;
  const count = Math.ceil((history?.total || 0) / 10);
  return (
    <main className="kf-dashboard">
      <div className="kf-row">
        <h1>Your progress</h1>
        <Link to="/">Start a test →</Link>
      </div>
      {error && (
        <section role="alert">
          {error}{" "}
          <button onClick={() => setRefresh((n) => n + 1)}>Retry</button>
        </section>
      )}
      {!stats && !error && <p role="status">Loading results…</p>}
      {o && !o.tests && (
        <section>
          <h2>No saved tests yet</h2>
          <Link to="/">Complete your first test →</Link>
        </section>
      )}
      {o?.tests > 0 && (
        <>
          <div className="kf-summary">
            {[
              ["Tests", o.tests],
              ["Average WPM", fmt(o.avgWpm)],
              ["Best WPM", fmt(o.bestWpm)],
              ["Accuracy", fmt(o.avgAccuracy) + "%"],
              [
                "Typing time",
                Math.floor(o.seconds / 60) + "m " + (o.seconds % 60) + "s",
              ],
            ].map(([key, value]) => (
              <section key={key}>
                <p>{key}</p>
                <strong>{value}</strong>
              </section>
            ))}
          </div>
          <Trend daily={stats.daily} />
          <section>
            <h2>Personal bests · WPM</h2>
            <div className="kf-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Mode</th>
                    {times.map((t) => (
                      <th key={t}>{t}s</th>
                    ))}
                    <th>Avg WPM</th>
                    <th>Avg accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(modes).map(([k, label]) => {
                    const m = stats.byLanguage.find((x) => x._id === k);
                    return (
                      <tr key={k}>
                        <th>{label}</th>
                        {times.map((t) => (
                          <td key={t}>
                            {fmt(
                              stats.personalBests.find(
                                (x) =>
                                  x._id.language === k && x._id.duration === t,
                              )?.wpm,
                            )}
                          </td>
                        ))}
                        <td>{fmt(m?.avgWpm)}</td>
                        <td>{m ? fmt(m.avgAccuracy) + "%" : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
          <section>
            <h2>Test history</h2>
            <div className="kf-controls">
              {filter("language", "Language", {
                "": "All languages",
                ...modes,
              })}
              {filter("duration", "Duration", {
                "": "All durations",
                ...Object.fromEntries(times.map((t) => [t, t + "s"])),
              })}
              {filter("sort", "Sort by", {
                completedAt: "Date",
                wpm: "WPM",
                accuracy: "Accuracy",
              })}
              {filter("order", "Order", {
                desc: "Descending",
                asc: "Ascending",
              })}
            </div>
            {!history && !error && <p>Loading runs…</p>}
            {history &&
              (!history.total ? (
                <p>No runs match these filters.</p>
              ) : (
                <>
                  <div className="kf-scroll">
                    <table>
                      <thead>
                        <tr>
                          {[
                            "Date · IST",
                            "Mode",
                            "Time",
                            "WPM",
                            "Accuracy",
                            "Action",
                          ].map((x) => (
                            <th key={x}>{x}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {history.items.map((r) => (
                          <tr key={r._id}>
                            <td>
                              {new Date(r.completedAt).toLocaleString("en-IN", {
                                timeZone: "Asia/Kolkata",
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </td>
                            <td>{modes[r.language]}</td>
                            <td>{r.duration}s</td>
                            <td>{fmt(r.wpm)}</td>
                            <td>{fmt(r.accuracy)}%</td>
                            <td>
                              <button
                                disabled={busy}
                                onClick={() => remove(r._id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {count > 1 && (
                    <div className="kf-row">
                      <button
                        disabled={busy || filters.page === 1}
                        onClick={() =>
                          setFilters({ ...filters, page: filters.page - 1 })
                        }
                      >
                        Previous
                      </button>
                      <p>
                        {filters.page} / {count}
                      </p>
                      <button
                        disabled={busy || filters.page >= count}
                        onClick={() =>
                          setFilters({ ...filters, page: filters.page + 1 })
                        }
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ))}
          </section>
        </>
      )}
    </main>
  );
}
