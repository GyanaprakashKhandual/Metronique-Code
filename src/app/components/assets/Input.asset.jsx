'use client';

import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

const Input = ({
    label,
    placeholder,
    value,
    onChange,
    type = 'text',
    error = false,
    errorMessage = '',
    disabled = false,
    required = false,
    icon = null,
    isDarkMode = false,
    fullWidth = false,
    size = 'md',
    className = '',
    ...props
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const sizeStyles = {
        sm: 'px-2 py-1 text-sm',
        md: 'px-3 py-2 text-base',
        lg: 'px-4 py-3 text-lg',
    };

    const baseStyles = `rounded border-2 transition-all duration-200 focus:outline-none font-medium ${sizeStyles[size]} ${fullWidth ? 'w-full' : ''
        }`;

    const focusedBorderColor = error ? 'border-red-500' : 'border-blue-500';
    const borderColor = error ? 'border-red-400' : isFocused ? focusedBorderColor : isDarkMode ? 'border-gray-600' : 'border-gray-300';

    const bgColor = disabled ? (isDarkMode ? 'bg-gray-700' : 'bg-gray-100') : isDarkMode ? 'bg-gray-800' : 'bg-white';
    const textColor = disabled ? (isDarkMode ? 'text-gray-500' : 'text-gray-400') : isDarkMode ? 'text-gray-100' : 'text-gray-900';

    const inputVariants = {
        focus: { scale: 1.02, boxShadow: `0 0 8px ${error ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)'}` },
        blur: { scale: 1, boxShadow: 'none' },
    };

    const inputType = type === 'password' && showPassword ? 'text' : type;

    return (
        <Box className={fullWidth ? 'w-full' : ''}>
            {label && (
                <label className={`block text-sm font-semibold mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <motion.div
                variants={inputVariants}
                animate={isFocused ? 'focus' : 'blur'}
                className={`relative flex items-center ${baseStyles} ${borderColor} ${bgColor} ${textColor} ${className}`}
            >
                {icon && (
                    <span className={`pr-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {icon}
                    </span>
                )}

                <input
                    type={inputType}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    disabled={disabled}
                    className={`flex-1 bg-transparent ${textColor} placeholder:${isDarkMode ? 'placeholder-gray-500' : 'placeholder-gray-400'} focus:outline-none`}
                    {...props}
                />

                {type === 'password' && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowPassword(!showPassword)}
                        className={`pl-2 transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700'}`}
                        type="button"
                    >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </motion.button>
                )}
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

export default Input;