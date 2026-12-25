import api from "../services/api";
import { useState, useEffect, useRef } from "react";
import { englishSnippets } from "../data/english";
import { javaSnippets } from "../data/java";
import { cppSnippets } from "../data/cpp";
import { pythonSnippets } from "../data/python";

const SNIPPET_MAP = {
  English: englishSnippets,
  cpp: cppSnippets,
  java: javaSnippets,
  python: pythonSnippets,
};

function TypingArea({ selectedLanguage, time, signedIn, onStatsChange }) {
  const [snippet, setSnippet] = useState(null);
  const currentSnippet = snippet?.text ?? "";
  const [save, setSave] = useState(null);
  const session = useRef(null);
  const finalText = useRef("");
  const [typedText, setTypedText] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [timeLeft, setTimeLeft] = useState(time);
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const inputRef = useRef(null);

  const endTimeRef = useRef(null);

  const currentIndex = typedText.length;
  const characters = currentSnippet.split("");

  function pickSnippet(language) {
    const pool = SNIPPET_MAP[language] ?? SNIPPET_MAP.English;
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }

  // App remounts this component for every restart, mode or account change.
  useEffect(() => {
    const controller = new AbortController();
    const local = () => ({ text: pickSnippet(selectedLanguage) });
    if (!signedIn) setSnippet(local());
    else
      api
        .get("/test/snippet", {
          params: { language: selectedLanguage.toLowerCase() },
          signal: controller.signal,
        })
        .then(({ data }) => {
          if (!controller.signal.aborted) setSnippet(data);
        })
        .catch(() => {
          if (!controller.signal.aborted) setSnippet(local());
        });
    return () => controller.abort();
  }, [selectedLanguage, signedIn]);

  useEffect(() => {
    if (snippet) inputRef.current?.focus();
  }, [snippet]);

  useEffect(() => {
    if (!isTyping) return;
    const timer = setInterval(() => {
      const left = Math.max(
        0,
        Math.ceil((endTimeRef.current - Date.now()) / 1000),
      );
      setTimeLeft(left);
      if (left > 0) return;
      clearInterval(timer);
      setIsTyping(false);
      setIsDone(true);
      const text = finalText.current;
      if (!signedIn)
        return setSave({
          message: "Guest practice · Sign in to save future runs.",
        });
      if (!text) return setSave({ message: "No text to save." });
      if (!session.current)
        return setSave({
          message: "Practice only · Passage unavailable online.",
          failed: true,
        });
      setSave({ message: "Saving result…" });
      // Complete a finished run even if Run Again unmounts this component.
      saveRun(session.current, text).then(setSave);
    }, 100);
    return () => clearInterval(timer);
  }, [isTyping, signedIn]);

  useEffect(() => {
    const totalChars = typedText.length;
    const correctChars = typedText
      .split("")
      .filter((c, i) => c === currentSnippet[i]).length;
    const elapsedSeconds = time - timeLeft;
    const wpm =
      elapsedSeconds > 0 ? correctChars / 5 / (elapsedSeconds / 60) : 0;
    const accuracy = totalChars > 0 ? (correctChars / totalChars) * 100 : 0;

    onStatsChange?.({
      save,
      wpm: save?.result?.wpm ?? wpm,
      accuracy: save?.result?.accuracy ?? accuracy,
      correctChars,
      mistakes,
      totalChars,
      timeLeft,
      isTyping,
      isDone,
    });
  }, [
    typedText,
    mistakes,
    timeLeft,
    isTyping,
    isDone,
    currentSnippet,
    time,
    onStatsChange,
    save,
  ]);

  function handleTyping(e) {
    if (
      !snippet ||
      isDone ||
      (endTimeRef.current && Date.now() >= endTimeRef.current)
    )
      return;
    const value = e.target.value;
    if (value.length > currentSnippet.length) return;
    if (!endTimeRef.current && value.length) {
      endTimeRef.current = Date.now() + Number(time) * 1000;
      setIsTyping(true);
      if (signedIn && snippet._id) {
        session.current = api
          .post("/test/start", {
            snippetId: snippet._id,
            duration: Number(time),
          })
          .then(({ data }) => ({ id: data.sessionId }))
          .catch((error) => ({ error }));
      }
    }
    finalText.current = value;
    if (
      value.length > typedText.length &&
      value[value.length - 1] !== currentSnippet[value.length - 1]
    ) {
      setMistakes((prev) => prev + 1);
    }

    setTypedText(value);
  }

  function handleKeyDown(e) {
    if (e.key === "Tab") {
      e.preventDefault();
      const cursor = e.target.selectionStart;
      const newValue =
        typedText.slice(0, cursor) + "  " + typedText.slice(cursor);
      handleTyping({ target: { value: newValue } });
    }
  }

  const isLowTime = timeLeft <= 5 && timeLeft > 0;

  return (
    <div className="card" onClick={() => inputRef.current?.focus()}>
      <div className={`timer-display ${isLowTime ? "low" : ""}`}>
        <span className="num">{timeLeft}</span>
        <span className="unit">s</span>
      </div>

      {!snippet && <p role="status">Loading passage…</p>}
      {signedIn && snippet && !snippet._id && (
        <p role="alert">Offline practice only. Press Esc to retry.</p>
      )}
      <div className="type-text">
        {characters.map((char, index) => {
          let className = "";
          if (index < currentIndex) {
            className = typedText[index] === char ? "correct" : "wrong";
          } else if (index === currentIndex) {
            className = "current";
          }
          return (
            <span key={index} className={className}>
              {char}
            </span>
          );
        })}

        <textarea
          ref={inputRef}
          value={typedText}
          onChange={handleTyping}
          onKeyDown={handleKeyDown}
          aria-label="Typing test"
          maxLength={currentSnippet.length}
          disabled={isDone || !snippet}
          spellCheck={false}
          className="typing-input"
        />
      </div>

      <div className="meta-row">
        <span>Mistakes: {mistakes}</span>
        <span>Characters: {currentIndex}</span>
      </div>

      <div className="hint-row">
        <span>
          {isDone ? "Time's up!" : "Click anywhere and start typing to begin"}
        </span>
        <span>
          <span className="kbd">Esc</span> to reset
        </span>
      </div>
    </div>
  );
}

async function saveRun(start, text) {
  try {
    const { id, error } = await start;
    if (error) throw error;
    const payload = { sessionId: id, typedText: text };
    let response;
    try {
      response = await api.post("/test/submit", payload);
    } catch (err) {
      // A delayed start request can leave the server timer slightly behind.
      if (err.response?.data?.error !== "Too early") throw err;
      await new Promise((resolve) => setTimeout(resolve, 1100));
      response = await api.post("/test/submit", payload);
    }
    const { result, newPersonalBest } = response.data;
    return { result, best: newPersonalBest, message: "Result saved" };
  } catch (err) {
    return {
      failed: true,
      message:
        err.response?.status === 401
          ? "Session expired. Sign in again."
          : "Could not confirm save. " +
            (err.response?.data?.error ?? "Check your connection."),
    };
  }
}
export default TypingArea;
