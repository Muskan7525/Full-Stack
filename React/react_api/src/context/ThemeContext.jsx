import { useState, createContext, Children, useContext } from "react";
const ThemeContext = createContext();
export const ThemeProvider = ({ Children }) => {
  const [isDark, setIsDark] = useState(false);
  const value = { isDark, setIsDark };

  return (
    <ThemeContext.Provider value={value}>{Children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
