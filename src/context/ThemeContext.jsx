import React, { createContext, useReducer, useMemo, useEffect } from "react";

const ThemeContext = createContext();

const initialState = { theme: "light" };

function themeReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return { ...state, theme: state.theme === "light" ? "dark" : "light" };
    case "SET_THEME":
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  // read theme from localStorage
  useEffect(() => {
    const stored = window.localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") {
      dispatch({ type: "SET_THEME", payload: stored });
    }
  }, []);

  // save theme to localStorage when it changes
  useEffect(() => {
    window.localStorage.setItem("theme", state.theme);
  }, [state.theme]);

  const toggleTheme = () => dispatch({ type: "TOGGLE_THEME" });

  const value = useMemo(() => ({ theme: state.theme, toggleTheme }), [state.theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export { ThemeContext, ThemeProvider };
