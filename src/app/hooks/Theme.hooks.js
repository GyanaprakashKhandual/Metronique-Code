/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useCallback, useEffect } from 'react';

export const useTheme = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [themeMode, setThemeMode] = useState('light');
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme');
        const storedMode = localStorage.getItem('themeMode') || 'light';
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        const shouldBeDark = storedTheme === 'dark' || (storedTheme === null && prefersDark);

        setIsDarkMode(shouldBeDark);
        setThemeMode(shouldBeDark ? 'dark' : 'light');

        if (shouldBeDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        setIsHydrated(true);
    }, []);

    const toggleTheme = useCallback(() => {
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
    }, []);

    const setThemeByMode = useCallback((mode) => {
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
    }, []);

    const getSystemTheme = useCallback(() => {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }, []);

    const getCurrentColors = useCallback(() => {
        const computedStyle = getComputedStyle(document.documentElement);
        return {
            primary: computedStyle.getPropertyValue('--color-primary').trim(),
            secondary: computedStyle.getPropertyValue('--color-secondary').trim(),
            background: computedStyle.getPropertyValue('--color-background').trim(),
            text: computedStyle.getPropertyValue('--color-text').trim(),
        };
    }, []);

    const themes = {
        light: {
            background: '#ffffff',
            foreground: '#000000',
            primary: '#3b82f6',
            secondary: '#1f2937',
            accent: '#06b6d4',
            muted: '#e5e7eb',
        },
        dark: {
            background: '#111827',
            foreground: '#f3f4f6',
            primary: '#3b82f6',
            secondary: '#9ca3af',
            accent: '#06b6d4',
            muted: '#374151',
        },
    };

    return {
        isDarkMode,
        themeMode,
        toggleTheme,
        setThemeByMode,
        getSystemTheme,
        getCurrentColors,
        themes,
        isHydrated,
    };
};