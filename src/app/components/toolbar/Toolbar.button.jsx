'use client';

import React from 'react';
import {
    Button,
    Tooltip,
    CircularProgress,
} from '@mui/material';
import { motion } from 'framer-motion';

const ToolbarButton = ({
    icon,
    label,
    onClick,
    disabled = false,
    variant = 'secondary',
    tooltip = '',
    isLoading = false,
    className = '',
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'primary':
                return {
                    base: 'bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600',
                    disabled: 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400',
                };
            case 'danger':
                return {
                    base: 'bg-red-600 dark:bg-red-700 text-white hover:bg-red-700 dark:hover:bg-red-600',
                    disabled: 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400',
                };
            case 'success':
                return {
                    base: 'bg-green-600 dark:bg-green-700 text-white hover:bg-green-700 dark:hover:bg-green-600',
                    disabled: 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400',
                };
            case 'secondary':
            default:
                return {
                    base: 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700 border border-gray-300 dark:border-gray-700',
                    disabled: 'bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-600 border border-gray-200 dark:border-gray-800',
                };
        }
    };

    const styles = getVariantStyles();
    const finalStyle = disabled ? styles.disabled : styles.base;

    const buttonVariants = {
        rest: { scale: 1, boxShadow: '0px 0px 0px rgba(0,0,0,0)' },
        hover: {
            scale: disabled ? 1 : 1.05,
            boxShadow: disabled ? 'none' : '0px 4px 12px rgba(0,0,0,0.15)',
            transition: { duration: 0.2 },
        },
        tap: {
            scale: disabled ? 1 : 0.95,
            transition: { duration: 0.1 },
        },
    };

    const iconVariants = {
        idle: { rotate: 0 },
        loading: { rotate: 360, transition: { duration: 1, repeat: Infinity } },
    };

    return (
        <Tooltip title={tooltip} arrow placement="bottom">
            <span>
                <motion.div
                    variants={buttonVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap="tap"
                >
                    <button
                        onClick={onClick}
                        disabled={disabled || isLoading}
                        className={`
              px-3 py-2 rounded font-semibold text-sm
              flex items-center gap-2 transition-all duration-200
              ${finalStyle}
              ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
              ${className}
            `}
                    >
                        <motion.div
                            variants={iconVariants}
                            animate={isLoading ? 'loading' : 'idle'}
                        >
                            {isLoading ? (
                                <CircularProgress size={16} color="inherit" />
                            ) : (
                                icon
                            )}
                        </motion.div>

                        {label && (
                            <span className="hidden sm:inline text-xs font-medium">
                                {label}
                            </span>
                        )}
                    </button>
                </motion.div>
            </span>
        </Tooltip>
    );
};

export default ToolbarButton;