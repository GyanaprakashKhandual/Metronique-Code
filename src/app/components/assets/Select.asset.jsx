'use client';

import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { ChevronDown, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Select = ({
    label,
    placeholder = 'Select an option',
    value,
    onChange,
    options = [],
    error = false,
    errorMessage = '',
    disabled = false,
    required = false,
    isDarkMode = false,
    fullWidth = false,
    size = 'md',
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const sizeStyles = {
        sm: 'px-2 py-1 text-sm',
        md: 'px-3 py-2 text-base',
        lg: 'px-4 py-3 text-lg',
    };

    const selectedOption = options.find((opt) => opt.value === value);

    const containerVariants = {
        rest: { scale: 1 },
        hover: { scale: disabled ? 1 : 1.02 },
    };

    const dropdownVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.2 },
        },
        exit: {
            opacity: 0,
            y: -10,
            transition: { duration: 0.15 },
        },
    };

    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <Box className={fullWidth ? 'w-full' : ''}>
            {label && (
                <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <motion.div
                variants={containerVariants}
                initial="rest"
                whileHover="hover"
                className="relative"
            >
                <motion.button
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    className={`w-full ${sizeStyles[size]} rounded border-2 transition-all duration-200 flex items-center justify-between ${error ? 'border-red-400' : isDarkMode ? 'border-gray-600' : 'border-gray-300'
                        } ${disabled ? (isDarkMode ? 'bg-gray-700' : 'bg-gray-100') : isDarkMode ? 'bg-gray-800' : 'bg-white'} ${disabled ? (isDarkMode ? 'text-gray-500' : 'text-gray-400') : isDarkMode ? 'text-gray-100' : 'text-gray-900'
                        } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'} ${className}`}
                >
                    <span className={selectedOption ? '' : isDarkMode ? 'text-gray-500' : 'text-gray-400'}>
                        {selectedOption?.label || placeholder}
                    </span>

                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <ChevronDown className="w-4 h-4" />
                    </motion.div>
                </motion.button>

                <AnimatePresence>
                    {isOpen && !disabled && (
                        <motion.div
                            variants={dropdownVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className={`absolute top-full left-0 right-0 mt-2 rounded border-2 shadow-lg z-50 ${isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-300'
                                }`}
                        >
                            <div className="max-h-64 overflow-y-auto">
                                {options.map((option, index) => (
                                    <motion.button
                                        key={option.value}
                                        onClick={() => handleSelect(option.value)}
                                        className={`w-full px-3 py-2 text-left text-sm transition-colors ${value === option.value
                                                ? isDarkMode
                                                    ? 'bg-blue-900 text-blue-100'
                                                    : 'bg-blue-100 text-blue-900'
                                                : isDarkMode
                                                    ? 'hover:bg-gray-700 text-gray-100'
                                                    : 'hover:bg-gray-100 text-gray-900'
                                            } ${index !== 0 ? (isDarkMode ? 'border-t border-gray-700' : 'border-t border-gray-200') : ''}`}
                                        whileHover={{ x: 4 }}
                                        transition={{ duration: 0.1 }}
                                    >
                                        {option.label}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {error && errorMessage && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1 mt-1 text-red-500"
                >
                    <AlertCircle className="w-4 h-4" />
                    <Typography variant="caption" className="text-red-500">
                        {errorMessage}
                    </Typography>
                </motion.div>
            )}
        </Box>
    );
};

export default Select;