function ResultModal({
  wpm = 0,
  accuracy = 0,
  mistakes = 0,
  save,
  onRestart,
  onClose,
}) {
  const stats = [
    { label: "WPM", value: Math.round(wpm) },
    { label: "Accuracy", value: `${Math.round(accuracy)}%` },
    { label: "Mistakes", value: mistakes },
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-preview">
        <div className="card">
          <div className="modal-badge">
            {save?.best ? "New Personal Best!" : "Run Complete"}
          </div>
          <h2>Great run!</h2>
          <p
            role="status"
            style={{
              color: save?.failed ? "var(--danger)" : "var(--accent-2)",
              textAlign: "center",
            }}
          >
            {save?.message}
          </p>

          <div className="modal-stats">
            {stats.map(({ label, value }) => (
              <div key={label} className="stat">
                <div className="val">{value}</div>
                <div className="lbl">{label}</div>
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <button className="btn-primary" onClick={onRestart}>
              Run Again
            </button>
            {onClose && (
              <button className="btn-secondary" onClick={onClose}>
                Close
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResultModal;
