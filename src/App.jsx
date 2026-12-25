import Navbar from "./components/Navbar";
import LanguageSelector from "./components/LanguageSelector";
import TimerSelector from "./components/TimerSelector";
import TypingArea from "./components/TypingArea";
import Stats from "./components/Stats";
import ResultModal from "./components/ResultModal";
import { useAuth } from "./context/AuthContext";
import { useState, useEffect } from "react";

import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Recovery from "./pages/Recovery";

function App() {
  return (
    <div className="page">
      <Navbar />
      <Routes>
        <Route path="/forgot-password" element={<Recovery key="forgot" />} />
        <Route
          path="/reset-password"
          element={<Recovery key="reset" reset />}
        />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<TypingHome />} />
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route path="/signup" element={<AuthPage key="signup" signupMode />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

function TypingHome() {
  const [time, setTime] = useState(30);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const { user, loading } = useAuth();
  const [closed, setClosed] = useState(false);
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

  useEffect(() => {
    function restart(event) {
      if (event.key === "Escape") setResetKey((k) => k + 1);
    }
    window.addEventListener("keydown", restart);
    return () => window.removeEventListener("keydown", restart);
  }, []);
  const attemptKey = JSON.stringify([
    user?.id,
    selectedLanguage,
    time,
    resetKey,
  ]);
  useEffect(() => {
    setClosed(false);
  }, [attemptKey]);
  if (loading) return <main role="status">Checking your session…</main>;
  return (
    <>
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
          key={attemptKey}
          signedIn={Boolean(user)}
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

      {liveStats.isDone && !closed && (
        <ResultModal
          wpm={liveStats.wpm}
          accuracy={liveStats.accuracy}
          mistakes={liveStats.mistakes}
          save={liveStats.save}
          onRestart={() => setResetKey((k) => k + 1)}
          onClose={() => setClosed(true)}
        />
      )}
    </>
  );
}

export default App;
