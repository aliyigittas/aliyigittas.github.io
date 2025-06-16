import { useTheme } from '../context/theme-context';
import { Sun, Moon, Monitor } from 'lucide-react';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const icon = {
    light: <Sun size={20} />,
    dark: <Moon size={20} />,
    system: <Monitor size={20} />
  }[theme];

  return (
    <button
      onClick={toggleTheme}
      className='flex flex-row gap-2 p-2 items-center justify-center rounded-xs hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors duration-300 cursor-pointer'
      aria-label="Toggle theme"
    >
      {icon}
    </button>
  );
};