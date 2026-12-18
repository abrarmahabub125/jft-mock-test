import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { loadPrefs, savePrefs } from "../../services/examRepository";

function applyTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
}

export default function ThemeToggle() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );

  useEffect(() => {
    applyTheme(dark);
    const prefs = loadPrefs();
    savePrefs({ ...prefs, theme: dark ? "dark" : "light" });
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((d) => !d)}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="group relative grid h-8 w-8 shrink-0 place-items-center rounded-pill border border-border/80 bg-surface text-fg shadow-sm transition-all duration-150 hover:border-primary/40 hover:bg-accent hover:text-accent-fg active:scale-95"
    >
      <span className="transition-transform duration-300 group-hover:rotate-12">
        {dark ? (
          <Sun size={16} aria-hidden="true" />
        ) : (
          <Moon size={16} aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
