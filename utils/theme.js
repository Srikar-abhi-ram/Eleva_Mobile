import { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';

// Define our theme colors
export const lightTheme = {
  primary: '#6C63FF',
  secondary: '#FF6584',
  background: {
    gradient: {
      start: '#F3F5F9',
      end: '#D5DCE7',
    },
    card: '#FFFFFF',
  },
  text: {
    primary: '#333333',
    secondary: '#666666',
    accent: '#6C63FF',
  },
  border: '#E1E1E1',
  shadow: {
    color: '#000000',
    opacity: 0.08,
  },
  statusBar: 'dark-content',
};

export const darkTheme = {
  primary: '#8C83FF',
  secondary: '#FF85A4',
  background: {
    gradient: {
      start: '#1A1A2E',
      end: '#16213E',
    },
    card: '#242535',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#CCCCCC',
    accent: '#8C83FF',
  },
  border: '#3A3A3A',
  shadow: {
    color: '#000000',
    opacity: 0.2,
  },
  statusBar: 'light-content',
};

// Create the theme context
const ThemeContext = createContext({
  theme: lightTheme,
  isDark: false,
  toggleTheme: () => {},
});

// Theme provider component
export const ThemeProvider = ({ children }) => {
  const deviceTheme = useColorScheme();
  const [isDark, setIsDark] = useState(deviceTheme === 'dark');
  
  // Update theme when device theme changes
  useEffect(() => {
    setIsDark(deviceTheme === 'dark');
  }, [deviceTheme]);
  
  // Toggle theme function
  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };
  
  const theme = isDark ? darkTheme : lightTheme;
  
  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme
export const useTheme = () => useContext(ThemeContext);