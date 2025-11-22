/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useCallback, useRef, useEffect } from 'react';

export const useCodeEditor = () => {
    const [code, setCode] = useState('');
    const [cursorPosition, setCursorPosition] = useState(0);
    const [selectedText, setSelectedText] = useState('');
    const [lineCount, setLineCount] = useState(1);
    const textareaRef = useRef(null);

    useEffect(() => {
        const lines = code.split('\n').length;
        setLineCount(lines);
    }, [code]);

    const handleCodeChange = useCallback((newCode) => {
        setCode(newCode);
    }, []);

    const handleCursorChange = useCallback((position) => {
        setCursorPosition(position);
    }, []);

    const insertCode = useCallback((text, position = cursorPosition) => {
        const before = code.substring(0, position);
        const after = code.substring(position);
        const newCode = before + text + after;
        setCode(newCode);
        setCursorPosition(position + text.length);
    }, [code, cursorPosition]);

    const replaceSelected = useCallback((text) => {
        if (textareaRef.current) {
            const start = textareaRef.current.selectionStart;
            const end = textareaRef.current.selectionEnd;
            const before = code.substring(0, start);
            const after = code.substring(end);
            const newCode = before + text + after;
            setCode(newCode);
            setCursorPosition(start + text.length);
        }
    }, [code]);

    const getSelectedText = useCallback(() => {
        if (textareaRef.current) {
            const start = textareaRef.current.selectionStart;
            const end = textareaRef.current.selectionEnd;
            return code.substring(start, end);
        }
        return '';
    }, [code]);

    const selectRange = useCallback((start, end) => {
        if (textareaRef.current) {
            textareaRef.current.setSelectionRange(start, end);
            setCursorPosition(start);
        }
    }, []);

    const selectLine = useCallback((lineNumber) => {
        const lines = code.split('\n');
        let start = 0;
        for (let i = 0; i < lineNumber - 1; i++) {
            start += lines[i].length + 1;
        }
        const end = start + lines[lineNumber - 1].length;
        selectRange(start, end);
    }, [code, selectRange]);

    const deleteSelection = useCallback(() => {
        if (textareaRef.current) {
            const start = textareaRef.current.selectionStart;
            const end = textareaRef.current.selectionEnd;
            const before = code.substring(0, start);
            const after = code.substring(end);
            const newCode = before + after;
            setCode(newCode);
            setCursorPosition(start);
        }
    }, [code]);

    const getCurrentLine = useCallback(() => {
        const lines = code.split('\n');
        let currentLine = 0;
        let count = 0;
        for (let i = 0; i < lines.length; i++) {
            count += lines[i].length + 1;
            if (count >= cursorPosition) {
                currentLine = i;
                break;
            }
        }
        return {
            lineNumber: currentLine + 1,
            content: lines[currentLine],
            lineStart: count - lines[currentLine].length - 1,
            lineEnd: count - 1,
        };
    }, [code, cursorPosition]);

    const getCurrentColumn = useCallback(() => {
        const currentLine = getCurrentLine();
        return cursorPosition - currentLine.lineStart;
    }, [cursorPosition, getCurrentLine]);

    const formatCode = useCallback((formatter) => {
        const formatted = formatter(code);
        setCode(formatted);
    }, [code]);

    const clearCode = useCallback(() => {
        setCode('');
        setCursorPosition(0);
    }, []);

    const focusEditor = useCallback(() => {
        if (textareaRef.current) {
            textareaRef.current.focus();
        }
    }, []);

    return {
        code,
        setCode: handleCodeChange,
        cursorPosition,
        setCursorPosition: handleCursorChange,
        selectedText,
        lineCount,
        textareaRef,
        insertCode,
        replaceSelected,
        getSelectedText,
        selectRange,
        selectLine,
        deleteSelection,
        getCurrentLine,
        getCurrentColumn,
        formatCode,
        clearCode,
        focusEditor,
    };
};