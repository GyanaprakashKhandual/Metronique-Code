'use client';

import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

const Spinner = ({
    size = 'md',
    color = 'primary',
    label = '',
    fullPage = false,
    isDarkMode = false,
    variant = 'default',
}) => {
    const sizeMap = {
        sm: { spinner: 24, icon: 12 },
        md: { spinner: 40, icon: 16 },
        lg: { spinner: 56, icon: 20 },
        xl: { spinner: 72, icon: 24 },
    };

    const colorMap = {
        primary: '#3b82f6',
        success: '#10b981',
        danger: '#ef4444',
        warning: '#f59e0b',
        info: '#06b6d4',
    };

    const { spinner, icon } = sizeMap[size];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } },
    };

    const pulseVariants = {
        pulse: {
            opacity: [1, 0.5, 1],
            transition: { duration: 1.5, repeat: Infinity },
        },
    };

    const spinVariants = {
        spin: {
            rotate: 360,
            transition: { duration: 2, repeat: Infinity, ease: 'linear' },
        },
    };

    const dotVariants = {
        bounce: {
            y: [0, -8, 0],
            transition: { duration: 0.6, repeat: Infinity },
        },
    };

    if (variant === 'dots') {
        return (
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={`${fullPage ? 'flex items-center justify-center min-h-screen' : 'flex items-center justify-center'}`}
            >
                <Box className="flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            variants={dotVariants}
                            animate="bounce"
                            transition={{ delay: i * 0.1 }}
                            className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-blue-400' : 'bg-blue-600'}`}
                        />
                    ))}
                </Box>
            </motion.div>
        );
    }

    if (variant === 'pulse') {
        return (
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={`${fullPage ? 'flex items-center justify-center min-h-screen' : 'flex items-center justify-center'}`}
            >
                <motion.div
                    variants={pulseVariants}
                    animate="pulse"
                    className={`w-10 h-10 rounded-full ${isDarkMode ? 'bg-blue-500' : 'bg-blue-600'}`}
                />
            </motion.div>
        );
    }

    if (variant === 'icon') {
        return (
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={`${fullPage ? 'flex flex-col items-center justify-center min-h-screen gap-4' : 'flex flex-col items-center justify-center gap-4'}`}
            >
                <motion.div
                    variants={spinVariants}
                    animate="spin"
                >
                    <Zap
                        className={`w-${size === 'sm' ? 6 : size === 'md' ? 8 : size === 'lg' ? 10 : 12} h-${size === 'sm' ? 6 : size === 'md' ? 8 : size === 'lg' ? 10 : 12}`}
                        style={{ color: colorMap[color], width: icon, height: icon }}
                    />
                </motion.div>
                {label && (
                    <Typography
                        variant="body2"
                        className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                        {label}
                    </Typography>
                )}
            </motion.div>
        );
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`${fullPage ? 'flex flex-col items-center justify-center min-h-screen gap-4' : 'flex flex-col items-center justify-center gap-4'}`}
        >
            <CircularProgress
                size={spinner}
                sx={{
                    color: colorMap[color],
                }}
            />
            {label && (
                <Typography
                    variant="body2"
                    className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                    {label}
                </Typography>
            )}
        </motion.div>
    );
};

export default Spinner;