import './Themebutton.css';
import { useTheme } from '../../hook/useTheme';

export function ThemeChange() {
  const { theme, toggleTheme } = useTheme();

  return (
    <span>
      <img
        src={theme === 'dark' ? 'light.png' : 'dark.png'}
        onClick={toggleTheme}
        className='Button'
      />
    </span>
  );
}