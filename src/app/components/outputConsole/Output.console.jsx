'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    Typography,
    IconButton,
    Tooltip,
    Card,
    Chip,
    Divider,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    Trash2,
    Copy,
    Download,
    AlertCircle,
    CheckCircle,
    Clock,
    Zap,
    TerminalSquare,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const OutputConsole = ({
    output,
    error,
    isLoading,
    executionTime,
    isDarkMode,
    onClear,
    language,
}) => {
    const [copied, setCopied] = useState(false);
    const [autoScroll, setAutoScroll] = useState(true);
    const consoleEndRef = useRef(null);
    const consoleBoxRef = useRef(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    useEffect(() => {
        if (autoScroll && consoleEndRef.current) {
            consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [output, error, autoScroll]);

    const handleScroll = () => {
        if (consoleBoxRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = consoleBoxRef.current;
            setAutoScroll(scrollHeight - scrollTop - clientHeight < 50);
        }
    };

    const handleCopyOutput = () => {
        const textToCopy = error || output || 'No output';
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownloadOutput = () => {
        const element = document.createElement('a');
        const content = `Output:\n${output}\n\nErrors:\n${error || 'None'}`;
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `output-${Date.now()}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const hasContent = output.trim() || error.trim();
    const isError = error.trim().length > 0;
    const isSuccess = output.trim().length > 0 && !isError;

    const consoleVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
    };

    const messageVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
        exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
    };

    const lineVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 },
    };

    return (
        <motion.div
            variants={consoleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full h-full bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden transition-colors duration-300 flex flex-col"
        >
            <Box className="bg-linear-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                <Box className="flex items-center gap-3">
                    <div className="p-1.5 bg-slate-500 rounded">
                        <TerminalSquare className="w-4 h-4 text-white" />
                    </div>
                    <Box>
                        <Typography variant="subtitle2" className="font-bold text-gray-900 dark:text-white">
                            Output Console
                        </Typography>
                        <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                            {language?.name || 'Execution'} Results
                        </Typography>
                    </Box>
                </Box>

                <Box className="flex items-center gap-2">
                    {executionTime && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900 rounded"
                        >
                            <Clock className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                            <Typography variant="caption" className="text-blue-700 dark:text-blue-300 font-semibold">
                                {executionTime}ms
                            </Typography>
                        </motion.div>
                    )}

                    <Tooltip title={copied ? 'Copied!' : 'Copy Output'}>
                        <motion.span whileTap={{ scale: 0.95 }}>
                            <IconButton
                                size="small"
                                onClick={handleCopyOutput}
                                disabled={!hasContent}
                                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-50"
                            >
                                <Copy className="w-4 h-4" />
                            </IconButton>
                        </motion.span>
                    </Tooltip>

                    <Tooltip title="Download Output">
                        <motion.span whileTap={{ scale: 0.95 }}>
                            <IconButton
                                size="small"
                                onClick={handleDownloadOutput}
                                disabled={!hasContent}
                                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 disabled:opacity-50"
                            >
                                <Download className="w-4 h-4" />
                            </IconButton>
                        </motion.span>
                    </Tooltip>

                    <Tooltip title="Clear Console">
                        <motion.span whileTap={{ scale: 0.95 }}>
                            <IconButton
                                size="small"
                                onClick={onClear}
                                disabled={!hasContent}
                                className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-50"
                            >
                                <Trash2 className="w-4 h-4" />
                            </IconButton>
                        </motion.span>
                    </Tooltip>
                </Box>
            </Box>

            <Box
                ref={consoleBoxRef}
                onScroll={handleScroll}
                className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-800 p-4 font-mono text-sm"
                style={{
                    scrollBehavior: 'smooth',
                }}
            >
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div
                            key="loading"
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="flex flex-col items-center justify-center h-full gap-3 py-8"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            >
                                <Zap className="w-8 h-8 text-blue-500" />
                            </motion.div>
                            <Typography className="text-gray-600 dark:text-gray-400 text-center">
                                Executing code...
                            </Typography>
                        </motion.div>
                    ) : !hasContent ? (
                        <motion.div
                            key="empty"
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="flex flex-col items-center justify-center h-full gap-3 text-center py-8"
                        >
                            <TerminalSquare className="w-8 h-8 text-gray-300 dark:text-gray-600" />
                            <Box>
                                <Typography className="text-gray-500 dark:text-gray-400">
                                    No output yet
                                </Typography>
                                <Typography variant="caption" className="text-gray-400 dark:text-gray-500">
                                    Run your code to see the results here
                                </Typography>
                            </Box>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="content"
                            variants={messageVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="space-y-2"
                        >
                            {isSuccess && (
                                <motion.div
                                    variants={lineVariants}
                                    className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900 rounded border-l-4 border-green-500 mb-3"
                                >
                                    <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 shrink-0" />
                                    <Typography variant="caption" className="text-green-700 dark:text-green-300 font-semibold">
                                        Execution Successful
                                    </Typography>
                                </motion.div>
                            )}

                            {isError && (
                                <motion.div
                                    variants={lineVariants}
                                    className="flex items-start gap-2 p-2 bg-red-50 dark:bg-red-900 rounded border-l-4 border-red-500 mb-3"
                                >
                                    <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                                    <Box className="flex-1">
                                        <Typography variant="caption" className="text-red-700 dark:text-red-300 font-semibold block">
                                            Error
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            component="div"
                                            className="text-red-600 dark:text-red-400 font-mono text-xs whitespace-pre-wrap wrap-break-word mt-1"
                                        >
                                            {error}
                                        </Typography>
                                    </Box>
                                </motion.div>
                            )}

                            {output && (
                                <motion.div
                                    variants={lineVariants}
                                    className="bg-white dark:bg-gray-700 p-3 rounded border border-gray-200 dark:border-gray-600"
                                >
                                    <Typography variant="caption" className="text-gray-500 dark:text-gray-400 font-semibold block mb-2">
                                        Standard Output
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        component="pre"
                                        className="text-gray-900 dark:text-gray-100 font-mono text-xs whitespace-pre-wrap wrap-break-word"
                                    >
                                        {output}
                                    </Typography>
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div ref={consoleEndRef} />
            </Box>

            <Box className="bg-gray-100 dark:bg-gray-800 px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <Box className="flex items-center gap-2">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-1"
                    >
                        {isError ? (
                            <Chip
                                icon={<AlertCircle className="w-3 h-3" />}
                                label="Error"
                                size="small"
                                color="error"
                                variant="outlined"
                            />
                        ) : isSuccess ? (
                            <Chip
                                icon={<CheckCircle className="w-3 h-3" />}
                                label="Success"
                                size="small"
                                color="success"
                                variant="outlined"
                            />
                        ) : (
                            <Chip
                                label="Ready"
                                size="small"
                                variant="outlined"
                            />
                        )}
                    </motion.div>
                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                        {!hasContent && 'Waiting for execution'}
                        {isError && 'Execution failed'}
                        {isSuccess && 'Execution completed'}
                    </Typography>
                </Box>

                <Box className="flex items-center gap-2">
                    <Typography variant="caption" className="text-gray-500 dark:text-gray-500 text-xs">
                        {autoScroll ? 'Auto-scroll: On' : 'Auto-scroll: Off'}
                    </Typography>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setAutoScroll(!autoScroll)}
                        className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${autoScroll
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                            }`}
                    >
                        {autoScroll ? 'On' : 'Off'}
                    </motion.button>
                </Box>
            </Box>
        </motion.div>
    );
};

export default OutputConsole;