'use client';

import React, { useState, useMemo } from 'react';
import {
    Autocomplete,
    TextField,
    Box,
    Paper,
    Typography,
    Chip,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import { Search, Code2 } from 'lucide-react';
import { motion } from 'framer-motion';
import LanguageList from './Language.list';

const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
    const [searchInput, setSearchInput] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const languages = [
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

    const filteredLanguages = useMemo(() => {
        if (!searchInput) return languages;
        const input = searchInput.toLowerCase();
        return languages.filter(
            (lang) =>
                lang.name.toLowerCase().includes(input) ||
                lang.category.toLowerCase().includes(input)
        );
    }, [searchInput]);

    const handleLanguageSelect = (language) => {
        onLanguageChange(language);
        setIsOpen(false);
        setSearchInput('');
    };

    return (
        <div className="w-full h-full bg-white dark:bg-gray-900 rounded-lg shadow-lg transition-colors duration-300">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 border-b border-gray-200 dark:border-gray-700"
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <Typography
                        variant="h5"
                        className="font-bold text-gray-900 dark:text-white"
                    >
                        Select Language
                    </Typography>
                </div>

                <Autocomplete
                    options={filteredLanguages}
                    getOptionLabel={(option) => option.name}
                    value={selectedLanguage}
                    onChange={(event, value) => handleLanguageSelect(value)}
                    inputValue={searchInput}
                    onInputChange={(event, value) => setSearchInput(value)}
                    open={isOpen}
                    onOpen={() => setIsOpen(true)}
                    onClose={() => setIsOpen(false)}
                    disabled={false}
                    disablePortal={false}
                    fullWidth
                    size="small"
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            placeholder="Search languages..."
                            variant="outlined"
                            InputProps={{
                                ...params.InputProps,
                                startAdornment: (
                                    <Search className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" />
                                ),
                            }}
                            className="bg-gray-50 dark:bg-gray-800"
                            sx={{
                                '& .MuiOutlinedInput-root': {
                                    color: 'inherit',
                                    '& fieldset': {
                                        borderColor: '#e5e7eb',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: '#3b82f6',
                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#3b82f6',
                                    },
                                },
                                '& .MuiOutlinedInput-input': {
                                    color: '#111827',
                                    '&::placeholder': {
                                        color: '#9ca3af',
                                        opacity: 1,
                                    },
                                },
                                '& .MuiOutlinedInput-input.dark': {
                                    color: '#f3f4f6',
                                },
                                '.dark & .MuiOutlinedInput-root': {
                                    '& fieldset': {
                                        borderColor: '#4b5563',
                                    },
                                    '&:hover fieldset': {
                                        borderColor: '#3b82f6',
                                    },
                                },
                                '.dark & .MuiOutlinedInput-input': {
                                    color: '#f3f4f6',
                                    '&::placeholder': {
                                        color: '#9ca3af',
                                    },
                                },
                            }}
                        />
                    )}
                    renderOption={(props, option) => (
                        <motion.li
                            {...props}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
                        >
                            <Box className="flex items-center gap-2 w-full px-2 py-1">
                                <span className="text-xl">{option.icon}</span>
                                <Box>
                                    <Typography variant="body2" className="font-semibold text-gray-900 dark:text-white">
                                        {option.name}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        className="text-gray-500 dark:text-gray-400"
                                    >
                                        {option.category} • v{option.version}
                                    </Typography>
                                </Box>
                            </Box>
                        </motion.li>
                    )}
                    noOptionsText={
                        <Typography className="text-gray-500 dark:text-gray-400 p-2">
                            No languages found
                        </Typography>
                    }
                />
            </motion.div>

            {selectedLanguage && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="p-6"
                >
                    <LanguageList selectedLanguage={selectedLanguage} />
                </motion.div>
            )}
        </div>
    );
};

export default LanguageSelector;