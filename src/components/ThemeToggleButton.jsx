import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const styles = {
    padding: "8px 16px",
    marginBottom: "16px",
    cursor: "pointer"
  };

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button style={styles} onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default ThemeToggleButton;
