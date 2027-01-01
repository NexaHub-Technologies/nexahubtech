import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../lib/theme";

export function ThemeToggle({ className }: { className?: string }) {
	const { theme, toggleTheme, mounted } = useTheme();
	const isDark = mounted && theme === "dark";
	const label = isDark ? "Switch to light mode" : "Switch to dark mode";

	return (
		<button
			type="button"
			onClick={toggleTheme}
			className={`theme-toggle ${className ?? ""}`}
			aria-label={label}
			title={label}
		>
			{isDark ? (
				<Sun className="w-[18px] h-[18px]" aria-hidden="true" />
			) : (
				<Moon className="w-[18px] h-[18px]" aria-hidden="true" />
			)}
		</button>
	);
}
