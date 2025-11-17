import React, { useState, useEffect } from "react";


const QUOTES = [
  "Stay focused, stay determined.",
  "Small steps every day lead to big results.",
  "Your only limit is your mind.",
  "Progress > Perfection.",
  "Believe you can, and you're halfway there.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Success starts with self-discipline.",
];
const EMOJIS = ["🎯", "👣", "🧠", "⚡️", "🌟", "💪", "🏆"];

function Header({ onNewNote }) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
  
    const interval = setInterval(() => {
    
      setVisible(false);
      setTimeout(() => {
        setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
        setVisible(true);
      }, 300);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-gray-500 p-6 flex items-center justify-between border-b border-gray-300">
      <div
        className={`w-2/3 flex items-center gap-3 text-white text-lg font-medium transition-opacity duration-300`}
        aria-live="polite"
        aria-atomic="true"
      >
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 text-xl shadow-sm flex-shrink-0"
          title="Motivation"
        >
          <span aria-hidden>{EMOJIS[quoteIndex]}</span>
        </div>
        <div
          className={`flex-1 truncate transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}
          style={{ willChange: "opacity" }}
        >
          {QUOTES[quoteIndex]}
        </div>
        <div className="ml-2 w-2 h-2 rounded-full bg-white/80 animate-pulse hidden sm:block" />
      </div>
      <button
        onClick={onNewNote}
        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 text-lg transition-colors shadow-sm"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        New Note
      </button>
    </header>
  );
}

export default Header;
