"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label="Toggle dark mode"
      className="
  relative w-11 h-6 rounded-full
  border border-black dark:border-white
  flex items-center px-1
  transition-colors
"
    >
      <span
        className={`h-4 w-4 rounded-full transition-transform
    ${dark ? "translate-x-5 bg-black" : "bg-black"}
    dark:bg-white
  `}
      />
    </button>
  );
}
