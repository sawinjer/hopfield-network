import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import { createTheme } from "@mui/material";
import type React from "react";
import { useState } from "react";
import { Theme } from "./Theme.enum";
import { ThemeContext } from "./ThemeContext";

export const ThemeProvider: React.FC<React.PropsWithChildren> = (props) => {
	const { children } = props;
	const [mode, setMode] = useState<Theme>(Theme.Dark);

	const theme = createTheme({
		palette: {
			mode,
		},
	});

	return (
		<ThemeContext.Provider value={{ mode, setMode }}>
			<EmotionThemeProvider theme={theme}>{children}</EmotionThemeProvider>
		</ThemeContext.Provider>
	);
};
