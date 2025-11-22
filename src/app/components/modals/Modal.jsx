'use client';

import React from 'react';
import { Box, Typography, IconButton, useTheme, useMediaQuery } from '@mui/material';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    size = 'md',
    isDarkMode = false,
    showCloseButton = true,
    showHeader = true,
}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const sizeClasses = {
        sm: 'max-w-sm',
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl',
    };

    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.2 } },
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: isMobile ? 1 : 0.95, y: isMobile ? 0 : 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.3, ease: 'easeOut' },
        },
        exit: {
            opacity: 0,
            scale: isMobile ? 1 : 0.95,
            y: isMobile ? 0 : 20,
            transition: { duration: 0.2 },
        },
    };

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <>
                    <motion.div
                        key="overlay"
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="fixed inset-0 bg-black bg-opacity-50 z-40"
                        onClick={onClose}
                    />

                    <motion.div
                        key="modal"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full mx-4 ${isMobile ? '' : sizeClasses[size]
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Box
                            className={`rounded-lg shadow-2xl overflow-hidden transition-colors duration-300 ${isDarkMode
                                    ? 'bg-gray-900 border border-gray-700'
                                    : 'bg-white border border-gray-200'
                                }`}
                        >
                            {showHeader && (
                                <Box
                                    className={`px-6 py-4 flex items-center justify-between border-b ${isDarkMode
                                            ? 'bg-gray-800 border-gray-700'
                                            : 'bg-gray-50 border-gray-200'
                                        }`}
                                >
                                    <Typography
                                        variant="h6"
                                        className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'
                                            }`}
                                    >
                                        {title}
                                    </Typography>

                                    {showCloseButton && (
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={onClose}
                                            className={`p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors`}
                                        >
                                            <X
                                                className={`w-5 h-5 ${isDarkMode
                                                        ? 'text-gray-400'
                                                        : 'text-gray-600'
                                                    }`}
                                            />
                                        </motion.button>
                                    )}
                                </Box>
                            )}

                            <Box className="p-6">{children}</Box>
                        </Box>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Modal;