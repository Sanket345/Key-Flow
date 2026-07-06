function TimerSelector({ time, setTime, isTyping = false }) {
  const timers = [15, 30, 60, 120];

  return (
    <div className="pill-group">
      {timers.map((timer) => (
        <button
          key={timer}
          type="button"
          disabled={isTyping}
          aria-pressed={time === timer}
          className={`pill mono ${time === timer ? "active" : ""}`}
          onClick={() => setTime(timer)}
        >
          {timer}s
        </button>
      ))}
    </div>
  );
}

export default TimerSelector;
