'use client';

import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Card,
    Divider,
    RadioGroup,
    FormControlLabel,
    Radio,
} from '@mui/material';
import { Palette, Moon, Sun, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeConfig = ({ isDarkMode }) => {
    const [themeMode, setThemeMode] = useState('light');
    const [accentColor, setAccentColor] = useState('#3b82f6');
    const [selectedThemePreset, setSelectedThemePreset] = useState('default');

    useEffect(() => {
        const stored = localStorage.getItem('themeMode');
        if (stored) setThemeMode(stored);

        const storedAccent = localStorage.getItem('accentColor');
        if (storedAccent) setAccentColor(storedAccent);

        const storedPreset = localStorage.getItem('themePreset');
        if (storedPreset) setSelectedThemePreset(storedPreset);
    }, []);

    const handleThemeModeChange = (event) => {
        const newMode = event.target.value;
        setThemeMode(newMode);
        localStorage.setItem('themeMode', newMode);

        if (newMode === 'dark') {
            document.documentElement.classList.add('dark');
        } else if (newMode === 'light') {
            document.documentElement.classList.remove('dark');
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (prefersDark) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        }
    };

    const handleAccentColorChange = (color) => {
        setAccentColor(color);
        localStorage.setItem('accentColor', color);
        document.documentElement.style.setProperty('--color-primary', color);
    };

    const handlePresetChange = (preset) => {
        setSelectedThemePreset(preset);
        localStorage.setItem('themePreset', preset);

        const presets = {
            default: '#3b82f6',
            purple: '#a855f7',
            green: '#10b981',
            red: '#ef4444',
            pink: '#ec4899',
            cyan: '#06b6d4',
        };

        handleAccentColorChange(presets[preset]);
    };

    const accentColors = [
        { name: 'Blue', value: '#3b82f6' },
        { name: 'Purple', value: '#a855f7' },
        { name: 'Green', value: '#10b981' },
        { name: 'Red', value: '#ef4444' },
        { name: 'Pink', value: '#ec4899' },
        { name: 'Cyan', value: '#06b6d4' },
        { name: 'Orange', value: '#f97316' },
        { name: 'Indigo', value: '#4f46e5' },
    ];

    const presets = [
        { id: 'default', name: 'Default', color: '#3b82f6' },
        { id: 'purple', name: 'Purple', color: '#a855f7' },
        { id: 'green', name: 'Green', color: '#10b981' },
        { id: 'red', name: 'Red', color: '#ef4444' },
        { id: 'pink', name: 'Pink', color: '#ec4899' },
        { id: 'cyan', name: 'Cyan', color: '#06b6d4' },
    ];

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
                    <Box className="flex items-center gap-2 mb-4">
                        <Monitor className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        <Typography variant="subtitle2" className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Theme Mode
                        </Typography>
                    </Box>

                    <Divider className={isDarkMode ? 'bg-gray-700 mb-4' : 'bg-gray-200 mb-4'} />

                    <RadioGroup
                        value={themeMode}
                        onChange={handleThemeModeChange}
                    >
                        <Box className="space-y-3">
                            <motion.div
                                whileHover={{ x: 4 }}
                                className={`p-3 rounded cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                            >
                                <FormControlLabel
                                    value="light"
                                    control={<Radio size="small" />}
                                    label={
                                        <Box className="flex items-center gap-2">
                                            <Sun className="w-4 h-4 text-yellow-500" />
                                            <Box>
                                                <Typography variant="body2" className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                                                    Light Mode
                                                </Typography>
                                                <Typography variant="caption" className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                                                    Bright white background with dark text
                                                </Typography>
                                            </Box>
                                        </Box>
                                    }
                                />
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 4 }}
                                className={`p-3 rounded cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                            >
                                <FormControlLabel
                                    value="dark"
                                    control={<Radio size="small" />}
                                    label={
                                        <Box className="flex items-center gap-2">
                                            <Moon className="w-4 h-4 text-indigo-400" />
                                            <Box>
                                                <Typography variant="body2" className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                                                    Dark Mode
                                                </Typography>
                                                <Typography variant="caption" className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                                                    Dark background with light text
                                                </Typography>
                                            </Box>
                                        </Box>
                                    }
                                />
                            </motion.div>

                            <motion.div
                                whileHover={{ x: 4 }}
                                className={`p-3 rounded cursor-pointer transition-colors ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                            >
                                <FormControlLabel
                                    value="auto"
                                    control={<Radio size="small" />}
                                    label={
                                        <Box className="flex items-center gap-2">
                                            <Monitor className="w-4 h-4 text-gray-500" />
                                            <Box>
                                                <Typography variant="body2" className={isDarkMode ? 'text-white' : 'text-gray-900'}>
                                                    Auto (System)
                                                </Typography>
                                                <Typography variant="caption" className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                                                    Match your system preference
                                                </Typography>
                                            </Box>
                                        </Box>
                                    }
                                />
                            </motion.div>
                        </Box>
                    </RadioGroup>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Box className="flex items-center gap-2 mb-4">
                        <Palette className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        <Typography variant="subtitle2" className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Color Presets
                        </Typography>
                    </Box>

                    <Divider className={isDarkMode ? 'bg-gray-700 mb-4' : 'bg-gray-200 mb-4'} />

                    <Box className="grid grid-cols-3 gap-3">
                        {presets.map((preset) => (
                            <motion.button
                                key={preset.id}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handlePresetChange(preset.id)}
                                className={`p-3 rounded border-2 transition-all ${selectedThemePreset === preset.id
                                        ? 'border-gray-700 dark:border-gray-400'
                                        : 'border-transparent'
                                    } ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                            >
                                <Box
                                    className="w-8 h-8 rounded mb-2 mx-auto"
                                    style={{ backgroundColor: preset.color, boxShadow: `0 0 12px ${preset.color}40` }}
                                />
                                <Typography variant="caption" className={`block font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                                    {preset.name}
                                </Typography>
                            </motion.button>
                        ))}
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Typography variant="subtitle2" className={`font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Custom Color
                    </Typography>

                    <Divider className={isDarkMode ? 'bg-gray-700 mb-4' : 'bg-gray-200 mb-4'} />

                    <Box className="space-y-3">
                        <Box className="flex items-center gap-3">
                            <input
                                type="color"
                                value={accentColor}
                                onChange={(e) => handleAccentColorChange(e.target.value)}
                                className="w-12 h-12 rounded cursor-pointer border-2 border-gray-300 dark:border-gray-600"
                            />
                            <Box>
                                <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                    Pick Accent Color
                                </Typography>
                                <Typography variant="caption" className={`font-mono ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {accentColor}
                                </Typography>
                            </Box>
                        </Box>

                        <Box className="flex flex-wrap gap-2 pt-2">
                            {accentColors.map((color) => (
                                <motion.button
                                    key={color.value}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleAccentColorChange(color.value)}
                                    className={`w-8 h-8 rounded border-2 transition-all ${accentColor === color.value ? 'border-white dark:border-gray-300' : 'border-transparent'
                                        }`}
                                    style={{
                                        backgroundColor: color.value,
                                        boxShadow: `0 0 8px ${color.value}40`,
                                    }}
                                    title={color.name}
                                />
                            ))}
                        </Box>
                    </Box>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className={`p-4 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Preview
                    </Typography>

                    <Divider className={isDarkMode ? 'bg-gray-700 mb-3' : 'bg-gray-200 mb-3'} />

                    <Box className={`p-4 rounded space-y-2 ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                        <Box className="flex items-center gap-2">
                            <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: accentColor }}
                            />
                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>
                                Primary Color - Accent Elements
                            </Typography>
                        </Box>

                        <Box className="flex items-center gap-2">
                            <button
                                className="px-3 py-1 rounded text-sm font-semibold text-white transition-opacity hover:opacity-90"
                                style={{ backgroundColor: accentColor }}
                            >
                                Button
                            </button>
                            <Typography variant="caption" className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                                Primary Button
                            </Typography>
                        </Box>
                    </Box>
                </Card>
            </motion.div>
        </motion.div>
    );
};

export default ThemeConfig;