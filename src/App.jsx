import { useEffect, useState } from "react";
import { ThemeProvider } from "./context/theme";
import Card from "./components/Card";
import Button from "./components/Button";

const App = () => {
    const [themeMode, setThemeMode] = useState(
        () => localStorage.getItem("theme") || "light"
    );

    const setDark = () => {
        setThemeMode("dark");
        localStorage.setItem("theme", "dark");
    };
    const setLight = () => {
        setThemeMode("light");
        localStorage.setItem("theme", "light");
    };

    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove("dark", "light");
        html.classList.add(themeMode);
    }, [themeMode]);

    return (
        <ThemeProvider value={{ themeMode, setDark, setLight }}>
            <div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        {/* Button */}
                        <Button />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                        {/* Card */}
                        <Card />
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
};

export default App;
