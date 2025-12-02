import { useState } from "react";

export default function ThemeToggle({ onChange }) {
  const [mode, setMode] = useState("light");

  function toggle() {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    onChange(next);
  }

  return (
    <div className="card">
      <h3>Tema: {mode}</h3>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}
