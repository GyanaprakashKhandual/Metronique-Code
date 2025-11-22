/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Slider,
    Select,
    MenuItem,
    Card,
    Divider,
} from '@mui/material';
import { Type, Plus, Minus, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

const FontSizeControl = ({ isDarkMode }) => {
    const [fontSize, setFontSize] = useState(14);
    const [fontFamily, setFontFamily] = useState('roboto-mono');
    const [lineHeight, setLineHeight] = useState(1.6);
    const [letterSpacing, setLetterSpacing] = useState(0);

    useEffect(() => {
        const stored = localStorage.getItem('fontSize');
        if (stored) setFontSize(parseInt(stored));

        const storedFamily = localStorage.getItem('fontFamily');
        if (storedFamily) setFontFamily(storedFamily);

        const storedLineHeight = localStorage.getItem('lineHeight');
        if (storedLineHeight) setLineHeight(parseFloat(storedLineHeight));

        const storedLetterSpacing = localStorage.getItem('letterSpacing');
        if (storedLetterSpacing) setLetterSpacing(parseInt(storedLetterSpacing));
    }, []);

    const handleFontSizeChange = (event, newValue) => {
        setFontSize(newValue);
        localStorage.setItem('fontSize', newValue.toString());
        document.documentElement.style.setProperty('--editor-font-size', `${newValue}px`);
    };

    const handleFontFamilyChange = (event) => {
        const newFamily = event.target.value;
        setFontFamily(newFamily);
        localStorage.setItem('fontFamily', newFamily);
        document.documentElement.style.setProperty('--editor-font-family', getFontFamily(newFamily));
    };

    const handleLineHeightChange = (event, newValue) => {
        setLineHeight(newValue);
        localStorage.setItem('lineHeight', newValue.toString());
        document.documentElement.style.setProperty('--editor-line-height', newValue.toString());
    };

    const handleLetterSpacingChange = (event, newValue) => {
        setLetterSpacing(newValue);
        localStorage.setItem('letterSpacing', newValue.toString());
        document.documentElement.style.setProperty('--editor-letter-spacing', `${newValue}px`);
    };

    const increaseFontSize = () => {
        if (fontSize < 28) handleFontSizeChange(null, fontSize + 1);
    };

    const decreaseFontSize = () => {
        if (fontSize > 8) handleFontSizeChange(null, fontSize - 1);
    };

    const resetFontSettings = () => {
        setFontSize(14);
        setFontFamily('roboto-mono');
        setLineHeight(1.6);
        setLetterSpacing(0);
        localStorage.setItem('fontSize', '14');
        localStorage.setItem('fontFamily', 'roboto-mono');
        localStorage.setItem('lineHeight', '1.6');
        localStorage.setItem('letterSpacing', '0');
    };

    const getFontFamily = (family) => {
        const families = {
            'roboto-mono': 'Roboto Mono, monospace',
            'courier': 'Courier New, monospace',
            'consolas': 'Consolas, monospace',
            'menlo': 'Menlo, monospace',
            'monaco': 'Monaco, monospace',
            'jetbrains': 'JetBrains Mono, monospace',
            'fira-code': 'Fira Code, monospace',
        };
        return families[family] || 'Roboto Mono, monospace';
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
        >
            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Box className="flex items-center justify-between mb-4">
                        <Box className="flex items-center gap-2">
                            <Type className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                            <Typography variant="subtitle2" className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                Font Size
                            </Typography>
                        </Box>
                        <Typography variant="caption" className={`font-mono font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                            {fontSize}px
                        </Typography>
                    </Box>

                    <Box className="space-y-4">
                        <Slider
                            value={fontSize}
                            onChange={handleFontSizeChange}
                            min={8}
                            max={28}
                            step={1}
                            marks={[
                                { value: 8, label: '8' },
                                { value: 14, label: '14' },
                                { value: 20, label: '20' },
                                { value: 28, label: '28' },
                            ]}
                            sx={{
                                color: '#3b82f6',
                                '& .MuiSlider-track': {
                                    backgroundColor: '#3b82f6',
                                },
                                '& .MuiSlider-rail': {
                                    backgroundColor: isDarkMode ? '#4b5563' : '#d1d5db',
                                },
                                '& .MuiSlider-thumb': {
                                    backgroundColor: '#3b82f6',
                                    boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)',
                                },
                            }}
                        />

                        <Box className="flex items-center gap-2 pt-2">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={decreaseFontSize}
                                disabled={fontSize <= 8}
                                className={`p-2 rounded transition-colors ${fontSize <= 8 ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                            >
                                <Minus className="w-4 h-4" />
                            </motion.button>

                            <div className={`flex-1 p-2 rounded text-center font-mono font-semibold ${isDarkMode ? 'bg-gray-700 text-white' : 'bg-white text-gray-900'}`}>
                                {fontSize}px
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={increaseFontSize}
                                disabled={fontSize >= 28}
                                className={`p-2 rounded transition-colors ${fontSize >= 28 ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                            >
                                <Plus className="w-4 h-4" />
                            </motion.button>
                        </Box>
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Font Family
                    </Typography>
                    <Divider className={isDarkMode ? 'bg-gray-700 mb-3' : 'bg-gray-200 mb-3'} />

                    <Select
                        value={fontFamily}
                        onChange={handleFontFamilyChange}
                        fullWidth
                        className={isDarkMode ? 'text-white' : ''}
                        sx={{
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: isDarkMode ? '#4b5563' : '#d1d5db',
                            },
                            '& .MuiOutlinedInput-root': {
                                color: isDarkMode ? '#f3f4f6' : '#111827',
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                    borderColor: '#3b82f6',
                                },
                            },
                        }}
                    >
                        <MenuItem value="roboto-mono">Roboto Mono</MenuItem>
                        <MenuItem value="courier">Courier New</MenuItem>
                        <MenuItem value="consolas">Consolas</MenuItem>
                        <MenuItem value="menlo">Menlo</MenuItem>
                        <MenuItem value="monaco">Monaco</MenuItem>
                        <MenuItem value="jetbrains">JetBrains Mono</MenuItem>
                        <MenuItem value="fira-code">Fira Code</MenuItem>
                    </Select>

                    <Box className={`mt-4 p-3 rounded font-mono text-sm ${isDarkMode ? 'bg-gray-900 border border-gray-700 text-gray-300' : 'bg-white border border-gray-200 text-gray-700'}`}>
                        <Typography variant="caption" className="block">
                            The quick brown fox jumps over the lazy dog
                        </Typography>
                        <Typography variant="caption" className="block mt-1">
                            1234567890 !@#$%^&*()
                        </Typography>
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Line Height
                    </Typography>
                    <Divider className={isDarkMode ? 'bg-gray-700 mb-3' : 'bg-gray-200 mb-3'} />

                    <Box className="space-y-3">
                        <Slider
                            value={lineHeight}
                            onChange={handleLineHeightChange}
                            min={1}
                            max={2}
                            step={0.1}
                            marks={[
                                { value: 1, label: '1' },
                                { value: 1.5, label: '1.5' },
                                { value: 2, label: '2' },
                            ]}
                            sx={{
                                color: '#3b82f6',
                                '& .MuiSlider-track': {
                                    backgroundColor: '#3b82f6',
                                },
                                '& .MuiSlider-rail': {
                                    backgroundColor: isDarkMode ? '#4b5563' : '#d1d5db',
                                },
                            }}
                        />
                        <Typography variant="caption" className={`block text-center font-mono ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Current: {lineHeight.toFixed(1)}
                        </Typography>
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Letter Spacing
                    </Typography>
                    <Divider className={isDarkMode ? 'bg-gray-700 mb-3' : 'bg-gray-200 mb-3'} />

                    <Box className="space-y-3">
                        <Slider
                            value={letterSpacing}
                            onChange={handleLetterSpacingChange}
                            min={-2}
                            max={4}
                            step={1}
                            marks={[
                                { value: -2, label: '-2' },
                                { value: 0, label: '0' },
                                { value: 4, label: '4' },
                            ]}
                            sx={{
                                color: '#3b82f6',
                                '& .MuiSlider-track': {
                                    backgroundColor: '#3b82f6',
                                },
                                '& .MuiSlider-rail': {
                                    backgroundColor: isDarkMode ? '#4b5563' : '#d1d5db',
                                },
                            }}
                        />
                        <Typography variant="caption" className={`block text-center font-mono ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Current: {letterSpacing}px
                        </Typography>
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={resetFontSettings}
                    className={`w-full px-4 py-3 rounded font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
                >
                    <RotateCcw className="w-4 h-4" />
                    Reset Font Settings
                </motion.button>
            </motion.div>
        </motion.div>
    );
};

export default FontSizeControl;