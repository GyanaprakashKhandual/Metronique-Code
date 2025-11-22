'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    Typography,
    Paper,
    Divider,
    Chip,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    Lightbulb,
    Code2,
    Zap,
    X,
    ChevronDown,
    ChevronUp,
    Copy,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SuggestionCard from './Suggestion.card';

const TabSuggestions = ({
    isOpen,
    onClose,
    suggestions,
    selectedIndex,
    onSelectSuggestion,
    isLoading,
    isDarkMode,
    language,
}) => {
    const [activeTab, setActiveTab] = useState('suggestions');
    const [copied, setCopied] = useState(false);
    const suggestionsRef = useRef(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    useEffect(() => {
        if (selectedIndex >= 0 && suggestionsRef.current) {
            const selectedElement = suggestionsRef.current.querySelector(
                `[data-index="${selectedIndex}"]`
            );
            if (selectedElement) {
                selectedElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }, [selectedIndex]);

    const handleCopySuggestion = (suggestion) => {
        navigator.clipboard.writeText(suggestion.value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const tabs = [
        { id: 'suggestions', label: 'Suggestions', icon: <Lightbulb className="w-4 h-4" /> },
        { id: 'snippets', label: 'Snippets', icon: <Code2 className="w-4 h-4" /> },
        { id: 'tips', label: 'Tips', icon: <Zap className="w-4 h-4" /> },
    ];

    const snippets = [
        {
            label: 'Quick Console',
            value: 'console.log()',
            description: 'Log to console',
            category: 'Utilities',
        },
        {
            label: 'Arrow Function',
            value: '() => {}',
            description: 'Arrow function syntax',
            category: 'Functions',
        },
        {
            label: 'Try Catch',
            value: 'try {} catch(e) {}',
            description: 'Error handling',
            category: 'Error Handling',
        },
        {
            label: 'Async Await',
            value: 'async function() {}',
            description: 'Asynchronous function',
            category: 'Async',
        },
    ];

    const tips = [
        {
            title: 'Keyboard Shortcuts',
            content: 'Use Ctrl+Enter to run code. Tab for indentation. Shift+Tab to dedent.',
            category: 'Shortcuts',
        },
        {
            title: 'Code Formatting',
            content: 'Proper indentation improves readability. Use consistent spacing and line breaks.',
            category: 'Best Practices',
        },
        {
            title: 'Error Debugging',
            content: 'Check the console output carefully. Read error messages from top to bottom.',
            category: 'Debugging',
        },
        {
            title: 'Performance',
            content: 'Avoid large loops. Use efficient algorithms. Monitor execution time.',
            category: 'Performance',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                staggerChildren: 0.05,
                delayChildren: 0.1,
            },
        },
        exit: { opacity: 0, y: 20, transition: { duration: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`fixed right-0 top-0 h-screen w-96 ${isMobile ? 'w-full' : 'w-96'
                        } z-40 shadow-2xl transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 border-l border-gray-700' : 'bg-white border-l border-gray-200'
                        }`}
                >
                    <Box className="h-full flex flex-col">
                        <Box
                            className={`px-4 py-3 flex items-center justify-between border-b ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                                }`}
                        >
                            <Box className="flex items-center gap-2">
                                <div
                                    className={`p-1.5 rounded ${isDarkMode ? 'bg-blue-900' : 'bg-blue-100'}`}
                                >
                                    <Lightbulb
                                        className={`w-4 h-4 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}
                                    />
                                </div>
                                <Typography
                                    variant="subtitle2"
                                    className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                                >
                                    AI Assistant
                                </Typography>
                            </Box>

                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                onClick={onClose}
                                className={`p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors`}
                            >
                                <X
                                    className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
                                />
                            </motion.button>
                        </Box>

                        <Box
                            className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
                        >
                            <Box className="flex gap-1 px-4 pt-3">
                                {tabs.map((tab) => (
                                    <motion.button
                                        key={tab.id}
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-1 px-3 py-2 rounded-t font-semibold text-sm transition-colors ${activeTab === tab.id
                                            ? isDarkMode
                                                ? 'bg-gray-700 text-blue-400 border-b-2 border-blue-400'
                                                : 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                                            : isDarkMode
                                                ? 'text-gray-400 hover:text-gray-300'
                                                : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                    >
                                        {tab.icon}
                                        {!isMobile && tab.label}
                                    </motion.button>
                                ))}
                            </Box>
                        </Box>

                        <Box className="flex-1 overflow-y-auto p-4 space-y-3" ref={suggestionsRef}>
                            <AnimatePresence mode="wait">
                                {activeTab === 'suggestions' && (
                                    <motion.div
                                        key="suggestions"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-3"
                                    >
                                        {isLoading ? (
                                            <Box className="flex flex-col items-center justify-center py-8 gap-3">
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                                >
                                                    <Zap className="w-6 h-6 text-blue-500" />
                                                </motion.div>
                                                <Typography
                                                    variant="caption"
                                                    className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}
                                                >
                                                    Generating suggestions...
                                                </Typography>
                                            </Box>
                                        ) : suggestions && suggestions.length > 0 ? (
                                            suggestions.map((suggestion, index) => (
                                                <motion.div
                                                    key={index}
                                                    data-index={index}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: index * 0.05 }}
                                                >
                                                    <SuggestionCard
                                                        suggestion={suggestion}
                                                        isSelected={index === selectedIndex}
                                                        onSelect={() => onSelectSuggestion(suggestion)}
                                                        isDarkMode={isDarkMode}
                                                        onCopy={() => handleCopySuggestion(suggestion)}
                                                    />
                                                </motion.div>
                                            ))
                                        ) : (
                                            <Box className="flex flex-col items-center justify-center py-8 gap-2">
                                                <Lightbulb
                                                    className={`w-8 h-8 ${isDarkMode ? 'text-gray-600' : 'text-gray-300'}`}
                                                />
                                                <Typography
                                                    variant="body2"
                                                    className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}
                                                >
                                                    Start typing to get suggestions
                                                </Typography>
                                            </Box>
                                        )}
                                    </motion.div>
                                )}

                                {activeTab === 'snippets' && (
                                    <motion.div
                                        key="snippets"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-3"
                                    >
                                        {snippets.map((snippet, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                            >
                                                <SuggestionCard
                                                    suggestion={snippet}
                                                    isSelected={false}
                                                    onSelect={() => onSelectSuggestion(snippet)}
                                                    isDarkMode={isDarkMode}
                                                    onCopy={() => handleCopySuggestion(snippet)}
                                                />
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}

                                {activeTab === 'tips' && (
                                    <motion.div
                                        key="tips"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-3"
                                    >
                                        {tips.map((tip, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                className={`p-3 rounded border-l-4 ${isDarkMode
                                                    ? 'bg-gray-800 border-blue-500'
                                                    : 'bg-blue-50 border-blue-500'
                                                    }`}
                                            >
                                                <Typography
                                                    variant="subtitle2"
                                                    className={`font-bold mb-1 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'
                                                        }`}
                                                >
                                                    {tip.title}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}
                                                >
                                                    {tip.content}
                                                </Typography>
                                                <Box className="mt-2">
                                                    <Chip
                                                        label={tip.category}
                                                        size="small"
                                                        variant="outlined"
                                                        className={`text-xs ${isDarkMode
                                                            ? 'border-gray-600 text-gray-400'
                                                            : 'border-gray-300 text-gray-600'
                                                            }`}
                                                    />
                                                </Box>
                                            </motion.div>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </Box>

                        <Box
                            className={`px-4 py-3 border-t ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'
                                }`}
                        >
                            <Typography
                                variant="caption"
                                className={`block text-center ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}
                            >
                                {language?.name || 'Select Language'} • Press Ctrl+Space for suggestions
                            </Typography>
                        </Box>
                    </Box>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TabSuggestions;