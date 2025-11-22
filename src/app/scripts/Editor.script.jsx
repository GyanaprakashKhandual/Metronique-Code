/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const EditorContext = createContext();

export const EditorProvider = ({ children }) => {
    const [code, setCode] = useState('');
    const [savedCode, setSavedCode] = useState('');
    const [fontSize, setFontSize] = useState(14);
    const [tabSize, setTabSize] = useState(4);
    const [lineWrap, setLineWrap] = useState(true);
    const [editorHistory, setEditorHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isCodeModified, setIsCodeModified] = useState(false);
    const [snippets, setSnippets] = useState([]);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        const storedCode = localStorage.getItem('currentCode') || '';
        const storedFontSize = parseInt(localStorage.getItem('fontSize')) || 14;
        const storedTabSize = parseInt(localStorage.getItem('tabSize')) || 4;
        const storedLineWrap = localStorage.getItem('lineWrap') !== 'false';
        const storedSnippets = JSON.parse(localStorage.getItem('snippets')) || [];
        const storedHistory = JSON.parse(localStorage.getItem('editorHistory')) || [];

        setCode(storedCode);
        setSavedCode(storedCode);
        setFontSize(storedFontSize);
        setTabSize(storedTabSize);
        setLineWrap(storedLineWrap);
        setSnippets(storedSnippets);
        setEditorHistory(storedHistory);
        setHistoryIndex(storedHistory.length - 1);
        setIsHydrated(true);
    }, []);

    const handleCodeChange = useCallback((newCode) => {
        setCode(newCode);
        setIsCodeModified(newCode !== savedCode);

        const newHistory = [...editorHistory.slice(0, historyIndex + 1), newCode];
        if (newHistory.length > 50) {
            newHistory.shift();
        }
        setEditorHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    }, [savedCode, editorHistory, historyIndex]);

    const saveCode = useCallback(() => {
        setSavedCode(code);
        setIsCodeModified(false);
        localStorage.setItem('currentCode', code);
        localStorage.setItem('editorHistory', JSON.stringify(editorHistory));
        return true;
    }, [code, editorHistory]);

    const undo = useCallback(() => {
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setCode(editorHistory[newIndex]);
            setIsCodeModified(editorHistory[newIndex] !== savedCode);
        }
    }, [historyIndex, editorHistory, savedCode]);

    const redo = useCallback(() => {
        if (historyIndex < editorHistory.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setCode(editorHistory[newIndex]);
            setIsCodeModified(editorHistory[newIndex] !== savedCode);
        }
    }, [historyIndex, editorHistory, savedCode]);

    const resetCode = useCallback(() => {
        setCode('');
        setIsCodeModified(true);
        const newHistory = [''];
        setEditorHistory(newHistory);
        setHistoryIndex(0);
    }, []);

    const changeFontSize = useCallback((size) => {
        setFontSize(size);
        localStorage.setItem('fontSize', size.toString());
    }, []);

    const changeTabSize = useCallback((size) => {
        setTabSize(size);
        localStorage.setItem('tabSize', size.toString());
    }, []);

    const toggleLineWrap = useCallback(() => {
        setLineWrap((prev) => {
            const newValue = !prev;
            localStorage.setItem('lineWrap', newValue.toString());
            return newValue;
        });
    }, []);

    const addSnippet = useCallback((snippet) => {
        const newSnippet = {
            id: Date.now(),
            ...snippet,
        };
        const updatedSnippets = [...snippets, newSnippet];
        setSnippets(updatedSnippets);
        localStorage.setItem('snippets', JSON.stringify(updatedSnippets));
        return newSnippet;
    }, [snippets]);

    const removeSnippet = useCallback((id) => {
        const updatedSnippets = snippets.filter((s) => s.id !== id);
        setSnippets(updatedSnippets);
        localStorage.setItem('snippets', JSON.stringify(updatedSnippets));
    }, [snippets]);

    const getSnippetsByLanguage = useCallback((language) => {
        return snippets.filter((s) => s.language === language);
    }, [snippets]);

    const value = {
        code,
        setCode: handleCodeChange,
        savedCode,
        saveCode,
        fontSize,
        changeFontSize,
        tabSize,
        changeTabSize,
        lineWrap,
        toggleLineWrap,
        editorHistory,
        historyIndex,
        undo,
        redo,
        resetCode,
        isCodeModified,
        snippets,
        addSnippet,
        removeSnippet,
        getSnippetsByLanguage,
        isHydrated,
    };

    return (
        <EditorContext.Provider value={value}>
            {children}
        </EditorContext.Provider>
    );
};

export const useEditor = () => {
    const context = useContext(EditorContext);
    if (!context) {
        throw new Error('useEditor must be used within EditorProvider');
    }
    return context;
};