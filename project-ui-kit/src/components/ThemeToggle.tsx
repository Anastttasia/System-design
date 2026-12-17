import { UiButton, useTheme } from "net-ui-1";

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div>
            <UiButton onClick={toggleTheme}>Тема: {theme}</UiButton>
        </div>
    );
};

export default ThemeToggle;