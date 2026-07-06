function Stats({
  wpm = 0,
  accuracy = 0,
  correctChars = 0,
  mistakes = 0,
  totalChars = 0,
}) {
  const stats = [
    { label: "WPM", value: Math.round(wpm), colorClass: "c-accent" },
    {
      label: "Accuracy",
      value: `${Math.round(accuracy)}%`,
      colorClass: "c-accent2",
    },
    { label: "Correct", value: correctChars, colorClass: "" },
    { label: "Mistakes", value: mistakes, colorClass: "c-danger" },
    { label: "Typed", value: totalChars, colorClass: "" },
  ];

  return (
    <div className="stats-grid">
      {stats.map(({ label, value, colorClass }) => (
        <div key={label} className={`stat ${colorClass}`}>
          <div className="val">{value}</div>
          <div className="lbl">{label}</div>
        </div>
      ))}
    </div>
  );
}

export default Stats;
