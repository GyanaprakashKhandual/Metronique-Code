'use client';

import React, { useEffect } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({
    isOpen,
    onClose,
    message,
    type = 'info',
    duration = 4000,
    position = 'bottom-right',
    isDarkMode = false,
}) => {
    useEffect(() => {
        if (isOpen && duration) {
            const timer = setTimeout(onClose, duration);
            return () => clearTimeout(timer);
        }
    }, [isOpen, duration, onClose]);

    const typeStyles = {
        success: {
            bg: isDarkMode ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200',
            icon: CheckCircle,
            iconColor: 'text-green-600 dark:text-green-400',
            text: isDarkMode ? 'text-green-100' : 'text-green-900',
        },
        error: {
            bg: isDarkMode ? 'bg-red-900 border-red-700' : 'bg-red-50 border-red-200',
            icon: AlertCircle,
            iconColor: 'text-red-600 dark:text-red-400',
            text: isDarkMode ? 'text-red-100' : 'text-red-900',
        },
        warning: {
            bg: isDarkMode ? 'bg-yellow-900 border-yellow-700' : 'bg-yellow-50 border-yellow-200',
            icon: AlertTriangle,
            iconColor: 'text-yellow-600 dark:text-yellow-400',
            text: isDarkMode ? 'text-yellow-100' : 'text-yellow-900',
        },
        info: {
            bg: isDarkMode ? 'bg-blue-900 border-blue-700' : 'bg-blue-50 border-blue-200',
            icon: Info,
            iconColor: 'text-blue-600 dark:text-blue-400',
            text: isDarkMode ? 'text-blue-100' : 'text-blue-900',
        },
    };

    const positionStyles = {
        'top-left': 'top-4 left-4',
        'top-right': 'top-4 right-4',
        'bottom-left': 'bottom-4 left-4',
        'bottom-right': 'bottom-4 right-4',
        'top-center': 'top-4 left-1/2 -translate-x-1/2',
        'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
    };

    const style = typeStyles[type];
    const IconComponent = style.icon;

    const toastVariants = {
        hidden: {
            opacity: 0,
            x: position.includes('right') ? 400 : position.includes('left') ? -400 : 0,
            y: position.includes('top') ? -100 : 100,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: { duration: 0.3, ease: 'easeOut' },
        },
        exit: {
            opacity: 0,
            x: position.includes('right') ? 400 : position.includes('left') ? -400 : 0,
            y: position.includes('top') ? -100 : 100,
            transition: { duration: 0.2 },
        },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    variants={toastVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={`fixed ${positionStyles[position]} z-50 pointer-events-auto`}
                >
                    <Box
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 shadow-lg transition-all duration-200 ${style.bg}`}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.1, duration: 0.3 }}
                        >
                            <IconComponent className={`w-5 h-5 shrink-0 ${style.iconColor}`} />
                        </motion.div>

                        <Typography
                            variant="body2"
                            className={`font-medium flex-1 ${style.text}`}
                        >
                            {message}
                        </Typography>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={onClose}
                            className={`ml-2 p-0.5 rounded hover:bg-white hover:bg-opacity-20 transition-colors`}
                        >
                            <X className={`w-4 h-4 ${style.iconColor}`} />
                        </motion.button>
                    </Box>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export const useToast = () => {
    const [toasts, setToasts] = React.useState([]);

    const addToast = (message, type = 'info', duration = 4000) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type, duration }]);
        return id;
    };

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    };

    return {
        toasts,
        addToast,
        removeToast,
        success: (message, duration) => addToast(message, 'success', duration),
        error: (message, duration) => addToast(message, 'error', duration),
        warning: (message, duration) => addToast(message, 'warning', duration),
        info: (message, duration) => addToast(message, 'info', duration),
    };
};

export default Toast;