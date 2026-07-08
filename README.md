# ⌨️ TypeFlow

A modern typing speed test built with **React** and **Vite**. Practice typing with English text or real programming language snippets while tracking your speed and accuracy in real time.

🌐 **Live Demo:** https://key-flow-henna.vercel.app/

---

## Features

- Multiple typing modes
  - English
  - C++
  - Java
  - Python
- Timer options (15s, 30s, 60s, 120s)
- Live WPM and accuracy tracking
- Character-by-character highlighting
- Results summary after each test
- Random text/code snippets
- Responsive design
- **Esc** key to restart the test

---

## Tech Stack

- React
- Vite
- JavaScript
- CSS

---

## Installation

```bash
git clone https://github.com/Sanket345/keyflow.git

cd keyflow

npm install

npm run dev
```

The app runs at:

```
http://localhost:5173
```

---

## Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── LanguageSelector.jsx
│   ├── TimerSelector.jsx
│   ├── TypingArea.jsx
│   ├── Stats.jsx
│   └── ResultModal.jsx
├── data/
│   ├── english.js
│   ├── cpp.js
│   ├── java.js
│   └── python.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx

public/
└── favicon.svg

index.html
vite.config.js
eslint.config.js
```

---

## Future Improvements

- Store personal best scores
- Add more programming languages
- Dark/Light mode
- User authentication
- Leaderboard

---

## Author

**Sanket Bharti**

GitHub: https://github.com/Sanket345
