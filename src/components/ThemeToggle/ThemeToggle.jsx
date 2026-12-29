
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../Context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${
        theme === "light" ? "dark" : "light"
      } mode`}
      title={`Switch to ${
        theme === "light" ? "dark" : "light"
      } mode`}
      className="flex h-10 w-10 items-center justify-center
        rounded-full border border-slate-200
        bg-white text-[#020932]
        transition-all duration-300
        hover:bg-[#feb908]
        cursor-pointer"
    >
      {theme === "light" ? (
        <Moon size={20} />
      ) : (
        <Sun size={20} />
      )}
    </button>
  );
};

export default ThemeToggle;
