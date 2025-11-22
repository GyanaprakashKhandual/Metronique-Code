'use client';

import React, { useState } from 'react';
import {
    Box,
    Typography,
    Chip,
    IconButton,
    Tooltip,
} from '@mui/material';
import {
    Copy,
    CheckCircle,
    Code2,
    Lightbulb,
    BookOpen,
    ArrowRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

const SuggestionCard = ({
    suggestion,
    isSelected,
    onSelect,
    isDarkMode,
    onCopy,
}) => {
    const [copied, setCopied] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    const handleCopy = () => {
        onCopy?.();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'method':
                return <Code2 className="w-4 h-4" />;
            case 'keyword':
                return <Lightbulb className="w-4 h-4" />;
            case 'function':
                return <BookOpen className="w-4 h-4" />;
            case 'class':
                return <Code2 className="w-4 h-4" />;
            case 'snippet':
                return <Code2 className="w-4 h-4" />;
            default:
                return <Lightbulb className="w-4 h-4" />;
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'method':
                return isDarkMode ? 'text-blue-400' : 'text-blue-600';
            case 'keyword':
                return isDarkMode ? 'text-purple-400' : 'text-purple-600';
            case 'function':
                return isDarkMode ? 'text-green-400' : 'text-green-600';
            case 'class':
                return isDarkMode ? 'text-orange-400' : 'text-orange-600';
            case 'snippet':
                return isDarkMode ? 'text-indigo-400' : 'text-indigo-600';
            default:
                return isDarkMode ? 'text-gray-400' : 'text-gray-600';
        }
    };

    const getChipColor = (type) => {
        switch (type) {
            case 'method':
                return { bg: isDarkMode ? 'bg-blue-900' : 'bg-blue-100', text: isDarkMode ? 'text-blue-300' : 'text-blue-700' };
            case 'keyword':
                return { bg: isDarkMode ? 'bg-purple-900' : 'bg-purple-100', text: isDarkMode ? 'text-purple-300' : 'text-purple-700' };
            case 'function':
                return { bg: isDarkMode ? 'bg-green-900' : 'bg-green-100', text: isDarkMode ? 'text-green-300' : 'text-green-700' };
            case 'class':
                return { bg: isDarkMode ? 'bg-orange-900' : 'bg-orange-100', text: isDarkMode ? 'text-orange-300' : 'text-orange-700' };
            case 'snippet':
                return { bg: isDarkMode ? 'bg-indigo-900' : 'bg-indigo-100', text: isDarkMode ? 'text-indigo-300' : 'text-indigo-700' };
            default:
                return { bg: isDarkMode ? 'bg-gray-800' : 'bg-gray-100', text: isDarkMode ? 'text-gray-300' : 'text-gray-700' };
        }
    };

    const typeColor = getTypeColor(suggestion.type);
    const chipColor = getChipColor(suggestion.type);

    const cardVariants = {
        rest: { scale: 1, y: 0 },
        hover: { scale: 1.02, y: -2, boxShadow: '0px 8px 16px rgba(0,0,0,0.15)' },
        selected: {
            scale: 1.02,
            boxShadow: '0px 8px 16px rgba(59, 130, 246, 0.3)',
            border: '2px solid #3b82f6',
        },
    };

    return (
        <motion.div
            variants={cardVariants}
            initial="rest"
            whileHover="hover"
            animate={isSelected ? 'selected' : 'rest'}
            whileTap={{ scale: 0.98 }}
            onClick={onSelect}
            className={`px-3 py-2 rounded-lg border-2 cursor-pointer transition-all duration-200 ${isSelected
                ? isDarkMode
                    ? 'bg-blue-900 border-blue-600'
                    : 'bg-blue-50 border-blue-600'
                : isDarkMode
                    ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
        >
            <Box className="flex items-start justify-between gap-2">
                <Box className="flex-1 min-w-0">
                    <Box className="flex items-center gap-2 mb-1">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1 }}
                            className={typeColor}
                        >
                            {getTypeIcon(suggestion.type)}
                        </motion.div>

                        <Typography
                            variant="body2"
                            className={`font-bold truncate ${isDarkMode ? 'text-gray-100' : 'text-gray-900'
                                }`}
                        >
                            {suggestion.label}
                        </Typography>

                        {isSelected && (
                            <motion.div
                                initial={{ scale: 0, rotate: -90 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <CheckCircle className="w-4 h-4 text-blue-500 shrink-0" />
                            </motion.div>
                        )}
                    </Box>

                    {suggestion.description && (
                        <Typography
                            variant="caption"
                            className={`block truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                }`}
                        >
                            {suggestion.description}
                        </Typography>
                    )}

                    <Box className="flex items-center gap-2 mt-1.5 flex-wrap">
                        {suggestion.type && (
                            <Chip
                                label={suggestion.type}
                                size="small"
                                className={`text-xs font-semibold ${chipColor.bg} ${chipColor.text}`}
                            />
                        )}

                        {suggestion.category && (
                            <Chip
                                label={suggestion.category}
                                size="small"
                                variant="outlined"
                                className={`text-xs ${isDarkMode ? 'border-gray-600 text-gray-400' : 'border-gray-300 text-gray-600'
                                    }`}
                            />
                        )}
                    </Box>
                </Box>

                <Box className="flex items-center gap-1 shrink-0">
                    <Tooltip title={copied ? 'Copied!' : 'Copy'} arrow placement="left">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleCopy();
                            }}
                            className={`p-1 rounded transition-colors ${isDarkMode
                                ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-300'
                                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            {copied ? (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                                <Copy className="w-4 h-4" />
                            )}
                        </motion.button>
                    </Tooltip>

                    {suggestion.value && (
                        <Tooltip title="Insert" arrow placement="left">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onSelect?.();
                                }}
                                className={`p-1 rounded transition-colors ${isDarkMode
                                    ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-300'
                                    : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <ArrowRight className="w-4 h-4" />
                            </motion.button>
                        </Tooltip>
                    )}
                </Box>
            </Box>

            {showDetails && suggestion.value && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`mt-2 pt-2 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}
                >
                    <Box
                        className={`p-2 rounded font-mono text-xs whitespace-pre-wrap wrap-break-word ${isDarkMode ? 'bg-gray-900 text-gray-300' : 'bg-gray-50 text-gray-700'
                            }`}
                    >
                        {suggestion.value}
                    </Box>
                </motion.div>
            )}

            {suggestion.value && (
                <motion.button
                    whileHover={{ x: 2 }}
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowDetails(!showDetails);
                    }}
                    className={`text-xs font-semibold mt-1.5 transition-colors ${isDarkMode
                        ? 'text-blue-400 hover:text-blue-300'
                        : 'text-blue-600 hover:text-blue-700'
                        }`}
                >
                    {showDetails ? 'Hide' : 'Show'} Code
                </motion.button>
            )}
        </motion.div>
    );
};

export default SuggestionCard;