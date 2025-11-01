import React, { useState } from "react";
import { Theme } from "./Theme.enum";
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import { createTheme } from "@mui/material";

interface ThemeContextValue {
  mode: Theme;
  toggleTheme: () => void;
}

// biome-ignore lint/style/noNonNullAssertion: <>
const ThemeContext = React.createContext<ThemeContextValue>(null!);

export const ThemeProvider: React.FC<React.PropsWithChildren> = (props) => {
  const { children } = props;
  const [mode, setMode] = useState<Theme>(Theme.Light);
  const toggleTheme = () => {
    setMode((mode) => {
      if (mode === Theme.Light) {
        return Theme.Dark;
      }

      return Theme.Light;
    });
  };

  const theme = createTheme({
    palette: {
      mode,
    },
  });

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <EmotionThemeProvider theme={theme}>{children}</EmotionThemeProvider>
    </ThemeContext.Provider>
  );
};
