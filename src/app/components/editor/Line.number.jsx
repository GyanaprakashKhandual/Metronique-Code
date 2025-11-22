'use client';

import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';

const LineNumbers = ({ lineCount, isDarkMode }) => {
    const lineNumbers = useMemo(() => {
        return Array.from({ length: lineCount }, (_, i) => i + 1);
    }, [lineCount]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.02,
                delayChildren: 0.1,
            },
        },
    };

    const lineVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.2 },
        },
    };

    return (
        <Box
            className={`w-16 border-r select-none overflow-hidden transition-colors duration-300 ${isDarkMode
                    ? 'bg-gray-800 border-gray-700'
                    : 'bg-gray-100 border-gray-200'
                }`}
            style={{
                minWidth: '56px',
                maxWidth: '56px',
            }}
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col"
            >
                {lineNumbers.map((lineNumber) => (
                    <motion.div
                        key={lineNumber}
                        variants={lineVariants}
                        className={`h-6 px-3 flex items-center justify-end font-mono text-xs transition-colors duration-200 ${isDarkMode
                                ? 'text-gray-500 hover:text-gray-400'
                                : 'text-gray-400 hover:text-gray-600'
                            }`}
                        style={{
                            lineHeight: '1.6',
                            minHeight: '24px',
                        }}
                    >
                        <Typography
                            variant="caption"
                            component="span"
                            className={`font-mono text-xs font-medium ${isDarkMode
                                    ? 'text-gray-500'
                                    : 'text-gray-400'
                                }`}
                        >
                            {lineNumber}
                        </Typography>
                    </motion.div>
                ))}
            </motion.div>
        </Box>
    );
};

export default LineNumbers;