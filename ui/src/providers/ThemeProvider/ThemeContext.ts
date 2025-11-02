import React, { useContext } from "react";
import type { Theme } from "./Theme.enum";

export interface ThemeContextValue {
	mode: Theme;
	setMode: (mode: Theme) => void;
}
// biome-ignore lint/style/noNonNullAssertion: <>
export const ThemeContext = React.createContext<ThemeContextValue>(null!);

export const useTheme = () => useContext(ThemeContext);
