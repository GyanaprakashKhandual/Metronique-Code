/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LanguageContext = createContext();

const LANGUAGES = [
    { id: 1, name: 'JavaScript', icon: '⚡', category: 'Web', version: 'ES2024' },
    { id: 2, name: 'Python', icon: '🐍', category: 'General', version: '3.12' },
    { id: 3, name: 'Java', icon: '☕', category: 'Enterprise', version: '21' },
    { id: 4, name: 'TypeScript', icon: '📘', category: 'Web', version: '5.3' },
    { id: 5, name: 'Go', icon: '🔵', category: 'Systems', version: '1.21' },
    { id: 6, name: 'Rust', icon: '🦀', category: 'Systems', version: '1.73' },
    { id: 7, name: 'C', icon: '📋', category: 'Systems', version: 'C23' },
    { id: 8, name: 'C++', icon: '➕', category: 'Systems', version: '23' },
    { id: 9, name: 'C#', icon: '#️⃣', category: 'Enterprise', version: '12' },
    { id: 10, name: 'PHP', icon: '🐘', category: 'Web', version: '8.3' },
    { id: 11, name: 'Ruby', icon: '💎', category: 'Web', version: '3.3' },
    { id: 12, name: 'Swift', icon: '🍎', category: 'Mobile', version: '5.9' },
    { id: 13, name: 'Kotlin', icon: '🔷', category: 'Mobile', version: '1.9' },
    { id: 14, name: 'Dart', icon: '🎯', category: 'Mobile', version: '3.2' },
    { id: 15, name: 'R', icon: '📊', category: 'Data Science', version: '4.3' },
    { id: 16, name: 'MATLAB', icon: '🔬', category: 'Data Science', version: 'R2024a' },
    { id: 17, name: 'Scala', icon: '🐉', category: 'JVM', version: '3.3' },
    { id: 18, name: 'Groovy', icon: '🌊', category: 'JVM', version: '4.0' },
    { id: 19, name: 'Perl', icon: '🐪', category: 'General', version: '5.38' },
    { id: 20, name: 'Lua', icon: '🌙', category: 'Scripting', version: '5.4' },
    { id: 21, name: 'Haskell', icon: '📐', category: 'Functional', version: '9.8' },
    { id: 22, name: 'Erlang', icon: '🔗', category: 'Concurrent', version: '26' },
    { id: 23, name: 'Elixir', icon: '💧', category: 'Functional', version: '1.15' },
    { id: 24, name: 'Clojure', icon: '⭐', category: 'Functional', version: '1.11' },
    { id: 25, name: 'F#', icon: '🔶', category: 'Functional', version: '8' },
    { id: 26, name: 'OCaml', icon: '🐫', category: 'Functional', version: '5.1' },
    { id: 27, name: 'Lisp', icon: '🎓', category: 'Functional', version: 'SBCL 2.3' },
    { id: 28, name: 'Scheme', icon: '🎪', category: 'Functional', version: 'R7RS' },
    { id: 29, name: 'Prolog', icon: '🧩', category: 'Logic', version: 'SWI 9' },
    { id: 30, name: 'SQL', icon: '🗄️', category: 'Database', version: 'SQL:2023' },
    { id: 31, name: 'HTML', icon: '🌐', category: 'Markup', version: '5' },
    { id: 32, name: 'CSS', icon: '🎨', category: 'Styling', version: '4' },
    { id: 33, name: 'XML', icon: '📝', category: 'Markup', version: '1.1' },
    { id: 34, name: 'JSON', icon: '📦', category: 'Data', version: 'RFC 8259' },
    { id: 35, name: 'YAML', icon: '📄', category: 'Data', version: '1.2' },
    { id: 36, name: 'TOML', icon: '🗂️', category: 'Data', version: '1.0' },
    { id: 37, name: 'Markdown', icon: '📖', category: 'Markup', version: 'CommonMark' },
    { id: 38, name: 'Shell', icon: '💻', category: 'Scripting', version: 'Bash 5' },
    { id: 39, name: 'PowerShell', icon: '⚙️', category: 'Scripting', version: '7.3' },
    { id: 40, name: 'Batch', icon: '📋', category: 'Scripting', version: 'Windows 11' },
    { id: 41, name: 'Vim Script', icon: '✏️', category: 'Scripting', version: '9' },
    { id: 42, name: 'VB.NET', icon: '🔷', category: 'Enterprise', version: '17' },
    { id: 43, name: 'Delphi', icon: '🎯', category: 'Enterprise', version: '12' },
    { id: 44, name: 'Objective-C', icon: '📱', category: 'Mobile', version: '2.0' },
    { id: 45, name: 'Assembly', icon: '⚙️', category: 'Low-Level', version: 'x86-64' },
    { id: 46, name: 'WebAssembly', icon: '🕸️', category: 'Web', version: '1.0' },
    { id: 47, name: 'Solidity', icon: '⛓️', category: 'Blockchain', version: '0.8.x' },
    { id: 48, name: 'Move', icon: '🚀', category: 'Blockchain', version: '1.0' },
    { id: 49, name: 'Circom', icon: '🔐', category: 'Cryptography', version: '2.1' },
    { id: 50, name: 'GLSL', icon: '🎮', category: 'Graphics', version: '4.6' },
];

export const LanguageProvider = ({ children }) => {
    const [selectedLanguage, setSelectedLanguage] = useState(null);
    const [recentLanguages, setRecentLanguages] = useState([]);
    const [favoriteLanguages, setFavoriteLanguages] = useState([]);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const storedLanguage = localStorage.getItem('selectedLanguage');
        const storedRecent = JSON.parse(localStorage.getItem('recentLanguages')) || [];
        const storedFavorites = JSON.parse(localStorage.getItem('favoriteLanguages')) || [];

        if (storedLanguage) {
            const language = LANGUAGES.find((l) => l.name === storedLanguage);
            if (language) {
                setSelectedLanguage(language);
            } else {
                setSelectedLanguage(LANGUAGES[0]);
            }
        } else {
            setSelectedLanguage(LANGUAGES[0]);
        }

        setRecentLanguages(storedRecent);
        setFavoriteLanguages(storedFavorites);
        setIsHydrated(true);
    }, []);

    const selectLanguage = useCallback((language) => {
        setSelectedLanguage(language);
        localStorage.setItem('selectedLanguage', language.name);

        const updatedRecent = [
            language,
            ...recentLanguages.filter((l) => l.id !== language.id),
        ].slice(0, 10);
        setRecentLanguages(updatedRecent);
        localStorage.setItem('recentLanguages', JSON.stringify(updatedRecent));
    }, [recentLanguages]);

    const toggleFavorite = useCallback((language) => {
        const isFavorite = favoriteLanguages.some((l) => l.id === language.id);
        const updatedFavorites = isFavorite
            ? favoriteLanguages.filter((l) => l.id !== language.id)
            : [...favoriteLanguages, language];

        setFavoriteLanguages(updatedFavorites);
        localStorage.setItem('favoriteLanguages', JSON.stringify(updatedFavorites));
    }, [favoriteLanguages]);

    const isFavorite = useCallback((languageId) => {
        return favoriteLanguages.some((l) => l.id === languageId);
    }, [favoriteLanguages]);

    const searchLanguages = useCallback((query) => {
        const lowerQuery = query.toLowerCase();
        return LANGUAGES.filter(
            (lang) =>
                lang.name.toLowerCase().includes(lowerQuery) ||
                lang.category.toLowerCase().includes(lowerQuery)
        );
    }, []);

    const getLanguagesByCategory = useCallback((category) => {
        return LANGUAGES.filter((lang) => lang.category === category);
    }, []);

    const getAllCategories = useCallback(() => {
        return [...new Set(LANGUAGES.map((lang) => lang.category))];
    }, []);

    const value = {
        selectedLanguage,
        selectLanguage,
        recentLanguages,
        favoriteLanguages,
        toggleFavorite,
        isFavorite,
        allLanguages: LANGUAGES,
        searchLanguages,
        getLanguagesByCategory,
        getAllCategories,
        isHydrated,
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
};