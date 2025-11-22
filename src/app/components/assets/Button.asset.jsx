'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    size = 'md',
    disabled = false,
    fullWidth = false,
    className = '',
    icon = null,
    loading = false,
    ...props
}) => {
    const baseStyles = 'font-semibold rounded transition-all duration-200 flex items-center justify-center gap-2';

    const variantStyles = {
        primary: 'bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600 disabled:bg-gray-400',
        secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:bg-gray-300 dark:disabled:bg-gray-800',
        danger: 'bg-red-600 dark:bg-red-700 text-white hover:bg-red-700 dark:hover:bg-red-600 disabled:bg-gray-400',
        success: 'bg-green-600 dark:bg-green-700 text-white hover:bg-green-700 dark:hover:bg-green-600 disabled:bg-gray-400',
        outline: 'border-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900 disabled:border-gray-400 disabled:text-gray-400',
    };

    const sizeStyles = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    };

    const widthStyles = fullWidth ? 'w-full' : '';
    const disabledStyles = disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer';

    const buttonVariants = {
        rest: { scale: 1 },
        hover: { scale: disabled ? 1 : 1.05, boxShadow: disabled ? 'none' : '0px 4px 12px rgba(0,0,0,0.15)' },
        tap: { scale: disabled ? 1 : 0.95 },
    };

    const spinVariants = {
        spin: {
            rotate: 360,
            transition: { duration: 1, repeat: Infinity, ease: 'linear' },
        },
    };

    return (
        <motion.button
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onClick={onClick}
            disabled={disabled || loading}
            className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} ${disabledStyles} ${className}`}
            {...props}
        >
            {loading && (
                <motion.div variants={spinVariants} animate="spin">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3" />
                        <path stroke="currentColor" strokeWidth="2" d="M12 2a10 10 0 010 20" strokeDasharray="31.4" strokeDashoffset="0" />
                    </svg>
                </motion.div>
            )}

            {icon && !loading && icon}

            {children}
        </motion.button>
    );
};

export default Button;