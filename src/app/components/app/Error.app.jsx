/* eslint-disable react-hooks/purity */
'use client';

import React, { useEffect } from 'react';
import { Box, Typography, Button, useTheme, useMediaQuery } from '@mui/material';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Error({ error, reset }) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    useEffect(() => {
        console.error('Application Error:', error);
    }, [error]);

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 },
        },
    };

    const errorContent = {
        title: 'Oops! Something went wrong',
        message: error?.message || 'An unexpected error occurred. Please try again.',
        details: error?.digest || 'Error details not available',
    };

    return (
        <html>
            <body className="bg-white dark:bg-gray-900 transition-colors duration-300">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="min-h-screen flex items-center justify-center px-4"
                >
                    <Box className="w-full max-w-md">
                        <Box className="text-center space-y-6">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, duration: 0.3 }}
                                className="flex justify-center"
                            >
                                <div className="p-4 bg-red-100 dark:bg-red-900 rounded-full">
                                    <AlertCircle className="w-12 h-12 text-red-600 dark:text-red-400" />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3, duration: 0.3 }}
                                className="space-y-2"
                            >
                                <Typography
                                    variant="h4"
                                    className="font-bold text-gray-900 dark:text-white"
                                >
                                    {errorContent.title}
                                </Typography>

                                <Typography
                                    variant="body1"
                                    className="text-gray-600 dark:text-gray-400"
                                >
                                    {errorContent.message}
                                </Typography>
                            </motion.div>

                            {!isMobile && errorContent.details && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.4, duration: 0.3 }}
                                    className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-left"
                                >
                                    <Typography
                                        variant="caption"
                                        className="block font-mono text-xs text-gray-600 dark:text-gray-400 break-all"
                                    >
                                        {errorContent.details}
                                    </Typography>
                                </motion.div>
                            )}

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.3 }}
                                className="flex flex-col gap-3 pt-4"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => reset()}
                                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <RotateCcw className="w-4 h-4" />
                                    Try Again
                                </motion.button>

                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => window.location.href = '/'}
                                    className="w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                                >
                                    <Home className="w-4 h-4" />
                                    Go Home
                                </motion.button>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.3 }}
                            >
                                <Typography
                                    variant="caption"
                                    className="text-gray-500 dark:text-gray-500 block mt-4"
                                >
                                    Error ID: {Date.now()}
                                </Typography>
                            </motion.div>
                        </Box>
                    </Box>
                </motion.div>
            </body>
        </html>
    );
}