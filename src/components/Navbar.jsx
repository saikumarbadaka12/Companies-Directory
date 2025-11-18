import { useState, useEffect } from "react";

function Navbar({ view, setView }) {
  const [isDark, setIsDark] = useState(false);

  // Sync UI with body class when rendering
  useEffect(() => {
    setIsDark(document.body.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    document.body.classList.toggle("dark");
    setIsDark(!isDark);
  };

  return (
    <nav className="navbar">
      <h2>Companies Directory</h2>

      <div className="nav-right">
        <button onClick={toggleTheme}>
          {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <button
          className={view === "cards" ? "active" : ""}
          onClick={() => setView("cards")}
        >
          Cards View
        </button>

        <button
          className={view === "table" ? "active" : ""}
          onClick={() => setView("table")}
        >
          Table View
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
