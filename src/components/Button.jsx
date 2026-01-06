import useTheme from "../context/theme";

const Button = () => {
    const { themeMode, setLight, setDark } = useTheme();
    const handleToggleButton = (e) => {
        const status = e.currentTarget.checked;

        status ? setDark() : setLight();
    };
    return (
        <label className="relative inline-flex items-center cursor-pointer">
            <input
                type="checkbox"
                value=""
                className="sr-only peer"
                checked={themeMode === "dark"}
                onChange={handleToggleButton}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-500  peer-hover:text-gray-900">
                Set {themeMode == "dark" ? "Light" : "Dark"} Mode
            </span>
        </label>
    );
};

export default Button;
