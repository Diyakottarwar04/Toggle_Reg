import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import ThemeToggleButton from "./components/ThemeToggleButton";
import RegisterForm from "./components/RegisterForm";

import "./index.css";

function ThemedPage() {
  const { theme } = useContext(ThemeContext);

  const pageStyle = {
    backgroundColor: theme === "light" ? "#f0f2f5" : "#1c1c1c",
    color: theme === "light" ? "#000" : "#fff",
    minHeight: "100vh",
  };

  return (
    <div style={pageStyle} className="centered-container">
      <div className="form-card">
        <div className="theme-toggle">
          <ThemeToggleButton />
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}


function App() {
  return (
    <ThemeProvider>
      <ThemedPage />
    </ThemeProvider>
  );
}

export default App;
