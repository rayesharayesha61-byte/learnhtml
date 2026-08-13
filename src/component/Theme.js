import React, { useState } from "react";

function Theme() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div>
      <h1>Theme Example</h1>

      {darkMode && <p>Dark Mode Enabled 🌙</p>}

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>
    </div>
  );
}

export default Theme;