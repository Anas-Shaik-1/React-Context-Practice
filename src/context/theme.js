import { createContext, useContext } from "react";

const ThemeContext = createContext({
    themeMode: "light",
    setLight: () => {},
    setDark: () => {},
});

export const ThemeProvider = ThemeContext.Provider;

export default function useTheme() {
    return useContext(ThemeContext);
}
