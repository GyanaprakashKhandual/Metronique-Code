/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Box, Typography, IconButton, Tooltip, useMediaQuery, useTheme } from '@mui/material';
import { Copy, Download, RotateCcw, Maximize2, Minimize2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atomOneDark, atomOneLight } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import LineNumbers from './Line.number';

const CodeEditor = ({
    code,
    setCode,
    language,
    isDarkMode,
    onRun,
    isRunning,
}) => {
    const [lineCount, setLineCount] = useState(1);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [selectedText, setSelectedText] = useState('');
    const [copied, setCopied] = useState(false);
    const [cursorPosition, setCursorPosition] = useState(0);
    const editorRef = useRef(null);
    const textareaRef = useRef(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const languageMap = {
        JavaScript: 'javascript',
        Python: 'python',
        Java: 'java',
        TypeScript: 'typescript',
        Go: 'go',
        Rust: 'rust',
        C: 'c',
        'C++': 'cpp',
        'C#': 'csharp',
        PHP: 'php',
        Ruby: 'ruby',
        Swift: 'swift',
        Kotlin: 'kotlin',
        Dart: 'dart',
        R: 'r',
        MATLAB: 'matlab',
        Scala: 'scala',
        Groovy: 'groovy',
        Perl: 'perl',
        Lua: 'lua',
        Haskell: 'haskell',
        Erlang: 'erlang',
        Elixir: 'elixir',
        Clojure: 'clojure',
        'F#': 'fsharp',
        OCaml: 'ocaml',
        Lisp: 'lisp',
        Scheme: 'scheme',
        Prolog: 'prolog',
        SQL: 'sql',
        HTML: 'html',
        CSS: 'css',
        XML: 'xml',
        JSON: 'json',
        YAML: 'yaml',
        TOML: 'toml',
        Markdown: 'markdown',
        Shell: 'bash',
        PowerShell: 'powershell',
        Batch: 'batch',
        'Vim Script': 'vim',
        'VB.NET': 'vbnet',
        Delphi: 'delphi',
        'Objective-C': 'objectivec',
        Assembly: 'x86asm',
        WebAssembly: 'wasm',
        Solidity: 'solidity',
        Move: 'move',
        Circom: 'circom',
        GLSL: 'glsl',
    };

    const currentLanguage = languageMap[language?.name] || 'javascript';

    useEffect(() => {
        if (textareaRef.current) {
            const lines = code.split('\n').length;
            setLineCount(lines);
        }
    }, [code]);

    const handleCodeChange = useCallback((e) => {
        const newCode = e.target.value;
        setCode(newCode);
        setCursorPosition(e.target.selectionStart);
    }, [setCode]);

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = textareaRef.current.selectionStart;
            const end = textareaRef.current.selectionEnd;
            const newCode = code.substring(0, start) + '\t' + code.substring(end);
            setCode(newCode);
            setTimeout(() => {
                textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 1;
            }, 0);
        }

        if (e.key === 'Enter') {
            const start = textareaRef.current.selectionStart;
            const lineStart = code.lastIndexOf('\n', start - 1) + 1;
            const lineText = code.substring(lineStart, start);
            const indentation = lineText.match(/^[ \t]*/)[0];
            e.preventDefault();
            const newCode = code.substring(0, start) + '\n' + indentation + code.substring(end);
            setCode(newCode);
            setTimeout(() => {
                textareaRef.current.selectionStart = textareaRef.current.selectionEnd =
                    start + 1 + indentation.length;
            }, 0);
        }
    }, [code, setCode]);

    const handleCopyCode = useCallback(() => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }, [code]);

    const handleDownloadCode = useCallback(() => {
        const element = document.createElement('a');
        const file = new Blob([code], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `code.${language?.name === 'JavaScript' ? 'js' : 'txt'}`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }, [code, language]);

    const handleResetCode = useCallback(() => {
        setCode('');
        setCursorPosition(0);
    }, [setCode]);

    const handleSelectAll = useCallback(() => {
        if (textareaRef.current) {
            textareaRef.current.select();
        }
    }, []);

    const highlighterStyle = isDarkMode ? atomOneDark : atomOneLight;

    const editorVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
    };

    const containerClass = isFullScreen
        ? 'fixed inset-0 z-50'
        : 'relative w-full h-full';

    return (
        <motion.div
            variants={editorVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`${containerClass} bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden transition-colors duration-300`}
        >
            <Box className="h-full flex flex-col">
                <Box className="bg-linear-to-r from-blue-50 to-blue-100 dark:from-blue-900 dark:to-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-700 gap-2">
                    <Box className="flex items-center gap-3">
                        <div className="p-1.5 bg-blue-500 rounded">
                            <Zap className="w-4 h-4 text-white" />
                        </div>
                        <Box>
                            <Typography variant="subtitle2" className="font-bold text-gray-900 dark:text-white">
                                {language?.name || 'Code Editor'}
                            </Typography>
                            <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                                {lineCount} lines • {code.length} characters
                            </Typography>
                        </Box>
                    </Box>

                    <Box className="flex items-center gap-1">
                        <Tooltip title={copied ? 'Copied!' : 'Copy Code'}>
                            <motion.span whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    size="small"
                                    onClick={handleCopyCode}
                                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                >
                                    <Copy className="w-4 h-4" />
                                </IconButton>
                            </motion.span>
                        </Tooltip>

                        <Tooltip title="Download Code">
                            <motion.span whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    size="small"
                                    onClick={handleDownloadCode}
                                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                >
                                    <Download className="w-4 h-4" />
                                </IconButton>
                            </motion.span>
                        </Tooltip>

                        <Tooltip title="Reset Code">
                            <motion.span whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    size="small"
                                    onClick={handleResetCode}
                                    className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                </IconButton>
                            </motion.span>
                        </Tooltip>

                        <Tooltip title={isFullScreen ? 'Exit Fullscreen' : 'Fullscreen'}>
                            <motion.span whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    size="small"
                                    onClick={() => setIsFullScreen(!isFullScreen)}
                                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                >
                                    {isFullScreen ? (
                                        <Minimize2 className="w-4 h-4" />
                                    ) : (
                                        <Maximize2 className="w-4 h-4" />
                                    )}
                                </IconButton>
                            </motion.span>
                        </Tooltip>
                    </Box>
                </Box>

                <Box className="flex-1 overflow-hidden flex bg-gray-50 dark:bg-gray-800">
                    <LineNumbers lineCount={lineCount} isDarkMode={isDarkMode} />

                    <Box
                        ref={editorRef}
                        className="flex-1 relative overflow-hidden"
                    >
                        <textarea
                            ref={textareaRef}
                            value={code}
                            onChange={handleCodeChange}
                            onKeyDown={handleKeyDown}
                            onSelect={handleSelectAll}
                            spellCheck="false"
                            className="absolute inset-0 w-full h-full p-4 bg-transparent text-gray-900 dark:text-gray-100 font-mono text-sm resize-none focus:outline-none z-10 caret-blue-500 dark:caret-blue-400"
                            style={{
                                fontFamily: 'Roboto Mono, monospace',
                                lineHeight: '1.6',
                                tabSize: 4,
                            }}
                            placeholder={`Write your ${language?.name || 'code'} here...`}
                        />

                        <div className="absolute inset-0 w-full h-full p-4 pointer-events-none overflow-hidden">
                            <SyntaxHighlighter
                                language={currentLanguage}
                                style={highlighterStyle}
                                showLineNumbers={false}
                                wrapLines={true}
                                customStyle={{
                                    margin: 0,
                                    padding: 0,
                                    backgroundColor: 'transparent',
                                    fontFamily: 'Roboto Mono, monospace',
                                    fontSize: '14px',
                                    lineHeight: '1.6',
                                }}
                                codeTagProps={{
                                    style: {
                                        fontFamily: 'Roboto Mono, monospace',
                                        fontSize: '14px',
                                    },
                                }}
                            >
                                {code}
                            </SyntaxHighlighter>
                        </div>
                    </Box>
                </Box>

                <Box className="bg-gray-100 dark:bg-gray-800 px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                        Language: {language?.name || 'Unknown'} • Extension: {language?.icon}
                    </Typography>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onRun}
                        disabled={isRunning || !code.trim()}
                        className={`px-4 py-1.5 rounded font-semibold text-sm transition-colors ${isRunning || !code.trim()
                                ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                                : 'bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
                            }`}
                    >
                        {isRunning ? 'Running...' : 'Run Code'}
                    </motion.button>
                </Box>
            </Box>
        </motion.div>
    );
};

export default CodeEditor;