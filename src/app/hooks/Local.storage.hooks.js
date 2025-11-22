/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useCallback, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(initialValue);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        try {
            const item = window.localStorage.getItem(key);
            if (item) {
                setStoredValue(JSON.parse(item));
            } else {
                setStoredValue(initialValue);
            }
        } catch (error) {
            console.error(`Error reading from localStorage for key "${key}":`, error);
            setStoredValue(initialValue);
        }
        setIsHydrated(true);
    }, [key, initialValue]);

    const setValue = useCallback(
        (value) => {
            try {
                const valueToStore = value instanceof Function ? value(storedValue) : value;
                setStoredValue(valueToStore);
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            } catch (error) {
                console.error(`Error writing to localStorage for key "${key}":`, error);
            }
        },
        [key, storedValue]
    );

    const removeValue = useCallback(() => {
        try {
            window.localStorage.removeItem(key);
            setStoredValue(initialValue);
        } catch (error) {
            console.error(`Error removing from localStorage for key "${key}":`, error);
        }
    }, [key, initialValue]);

    const clear = useCallback(() => {
        try {
            window.localStorage.clear();
            setStoredValue(initialValue);
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    }, [initialValue]);

    const getValue = useCallback(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error retrieving from localStorage for key "${key}":`, error);
            return null;
        }
    }, [key]);

    return {
        value: storedValue,
        setValue,
        removeValue,
        clear,
        getValue,
        isHydrated,
    };
};