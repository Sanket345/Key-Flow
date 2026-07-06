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

function TypingArea({ selectedLanguage, time, onStatsChange }) {
  const [currentSnippet, setCurrentSnippet] = useState("");
  const [typedText, setTypedText] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [timeLeft, setTimeLeft] = useState(time);
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const inputRef = useRef(null);
  const intervalRef = useRef(null);
  const endTimeRef = useRef(null);

  const currentIndex = typedText.length;
  const characters = currentSnippet.split("");

  function pickSnippet(language) {
    const pool = SNIPPET_MAP[language] ?? SNIPPET_MAP.English;
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }

  function resetTest() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    endTimeRef.current = null;

    setCurrentSnippet(pickSnippet(selectedLanguage));
    setTypedText("");
    setMistakes(0);
    setTimeLeft(time);
    setIsTyping(false);
    setIsDone(false);
    inputRef.current?.focus();
  }

  useEffect(() => {
    resetTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLanguage, time]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    function handleEscKeyDown(e) {
      if (e.key === "Escape") resetTest();
    }
    window.addEventListener("keydown", handleEscKeyDown);
    return () => window.removeEventListener("keydown", handleEscKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLanguage, time]);

  useEffect(() => {
    if (!isTyping || isDone) return;

    if (endTimeRef.current === null) {
      endTimeRef.current = Date.now() + timeLeft * 1000;
    }

    intervalRef.current = setInterval(() => {
      const remainingMs = endTimeRef.current - Date.now();
      const remainingSec = Math.max(0, Math.round(remainingMs / 1000));
      setTimeLeft(remainingSec);

      if (remainingSec <= 0) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsTyping(false);
        setIsDone(true);
      }
    }, 250);

    return () => {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTyping, isDone]);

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
      wpm,
      accuracy,
      correctChars,
      mistakes,
      totalChars,
      timeLeft,
      isTyping,
      isDone,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typedText, mistakes, timeLeft, isTyping, isDone]);

  function handleTyping(e) {
    if (isDone) return;
    if (!isTyping) setIsTyping(true);

    const value = e.target.value;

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
          disabled={isDone}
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

export default TypingArea;
