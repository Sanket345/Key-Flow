import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import TimerSelector from "./components/TimerSelector";
import TypingArea from "./components/TypingArea";
import Stats from "./components/Stats";
import ResultModal from "./components/ResultModal";
import { useState } from "react";

function App() {
  const [time, setTime] = useState(30);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [resetKey, setResetKey] = useState(0);

  const [liveStats, setLiveStats] = useState({
    wpm: 0,
    accuracy: 0,
    correctChars: 0,
    mistakes: 0,
    totalChars: 0,
    timeLeft: time,
    isTyping: false,
    isDone: false,
  });

  function handleRestart() {
    setResetKey((prev) => prev + 1);
    setLiveStats((prev) => ({
      ...prev,
      wpm: 0,
      accuracy: 0,
      correctChars: 0,
      mistakes: 0,
      totalChars: 0,
      timeLeft: time,
      isTyping: false,
      isDone: false,
    }));
  }

  function handleCloseModal() {
    setLiveStats((prev) => ({ ...prev, isDone: false }));
  }

  return (
    <div className="page">
      <Navbar />

      <main>
        <div className="hero">
          <h1>
            Type at the <span className="grad">speed of thought</span>
          </h1>
          <p>
            Sharpen your typing across prose and real code. Clean, fast,
            distraction-free.
          </p>
        </div>

        <div className="controls-row">
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
          />
          <TimerSelector
            time={time}
            setTime={setTime}
            isTyping={liveStats.isTyping}
          />
        </div>

        <TypingArea
          key={resetKey}
          selectedLanguage={selectedLanguage}
          time={time}
          onStatsChange={setLiveStats}
        />

        <Stats
          wpm={liveStats.wpm}
          accuracy={liveStats.accuracy}
          correctChars={liveStats.correctChars}
          mistakes={liveStats.mistakes}
          totalChars={liveStats.totalChars}
        />
      </main>

      <footer>KeyFlow</footer>

      {liveStats.isDone && (
        <ResultModal
          wpm={liveStats.wpm}
          accuracy={liveStats.accuracy}
          mistakes={liveStats.mistakes}
          onRestart={handleRestart}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;
