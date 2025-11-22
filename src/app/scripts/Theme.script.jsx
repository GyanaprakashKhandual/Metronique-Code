/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [themeMode, setThemeMode] = useState('light');
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        const storedMode = localStorage.getItem('themeMode') || 'light';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (storedTheme === 'dark' || (storedTheme === null && prefersDark)) {
            setIsDarkMode(true);
            setThemeMode('dark');
            document.documentElement.classList.add('dark');
        } else {
            setIsDarkMode(false);
            setThemeMode('light');
            document.documentElement.classList.remove('dark');
        }

        setIsHydrated(true);
    }, []);

    const toggleTheme = () => {
        setIsDarkMode((prev) => {
            const newValue = !prev;
            const newMode = newValue ? 'dark' : 'light';
            setThemeMode(newMode);
            localStorage.setItem('theme', newMode);
            localStorage.setItem('themeMode', newMode);

            if (newValue) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }

            return newValue;
        });
    };

    const setThemeByMode = (mode) => {
        const isDark = mode === 'dark';
        setIsDarkMode(isDark);
        setThemeMode(mode);
        localStorage.setItem('theme', mode);
        localStorage.setItem('themeMode', mode);

        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const value = {
        isDarkMode,
        themeMode,
        toggleTheme,
        setThemeByMode,
        isHydrated,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};