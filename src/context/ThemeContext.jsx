import { createContext, useContext, useEffect, useState } from 'react';
import { load, save, KEYS } from '../api/localStorage.js';

const ThemeContext = createContext(null);

// 主题状态：dark 为 true 时使用暗色主题，设置持久化到 localStorage
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => load(KEYS.THEME, false));

  useEffect(() => {
    save(KEYS.THEME, dark);
    document.body.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  const toggle = () => setDark((d) => !d);

  return (
    <ThemeContext.Provider value={{ dark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
