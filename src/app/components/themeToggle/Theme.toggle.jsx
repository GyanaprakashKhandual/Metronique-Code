/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useState, useEffect } from 'react';
import { IconButton, Tooltip, Box } from '@mui/material';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ThemeToggle = ({ isDarkMode, onToggle }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Box className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700" />
        );
    }

    const toggleVariants = {
        hidden: { opacity: 0, scale: 0.5 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, scale: 0.5, transition: { duration: 0.2 } },
    };

    const sunVariants = {
        initial: { rotate: 0, scale: 1 },
        animate: { rotate: 180, scale: 1 },
        exit: { rotate: 0, scale: 1 },
    };

    const moonVariants = {
        initial: { rotate: 180, scale: 1 },
        animate: { rotate: 0, scale: 1 },
        exit: { rotate: 180, scale: 1 },
    };

    return (
        <Tooltip title={isDarkMode ? 'Light Mode' : 'Dark Mode'} arrow placement="bottom">
            <motion.div whileTap={{ scale: 0.95 }} className="relative">
                <IconButton
                    onClick={onToggle}
                    className={`rounded-lg transition-all duration-300 ${isDarkMode
                            ? 'bg-indigo-900 hover:bg-indigo-800 text-indigo-200'
                            : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-700'
                        }`}
                >
                    <AnimatePresence mode="wait">
                        {isDarkMode ? (
                            <motion.div
                                key="moon"
                                variants={moonVariants}
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                            >
                                <Moon className="w-5 h-5" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="sun"
                                variants={sunVariants}
                                initial="initial"
                                animate="animate"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                            >
                                <Sun className="w-5 h-5" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </IconButton>
            </motion.div>
        </Tooltip>
    );
};

export default ThemeToggle;