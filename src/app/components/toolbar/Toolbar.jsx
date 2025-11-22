'use client';

import React, { useState } from 'react';
import {
    Box,
    Divider,
    Tooltip,
    Menu,
    MenuItem,
    Typography,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    Play,
    Square,
    RotateCcw,
    Settings,
    Share2,
    Save,
    Download,
    Zap,
    GitBranch,
    ChevronDown,
    Code,
    Copy,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ToolbarButton from './Toolbar.button';

const Toolbar = ({
    onRun,
    onStop,
    onReset,
    onSettings,
    onShare,
    onSave,
    onDownload,
    onFormat,
    isRunning,
    hasCode,
    isDarkMode,
    language,
    code,
}) => {
    const [shareAnchor, setShareAnchor] = useState(null);
    const [moreAnchor, setMoreAnchor] = useState(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

    const handleShareClick = (event) => {
        setShareAnchor(event.currentTarget);
    };

    const handleMoreClick = (event) => {
        setMoreAnchor(event.currentTarget);
    };

    const handleShareClose = () => {
        setShareAnchor(null);
    };

    const handleMoreClose = () => {
        setMoreAnchor(null);
    };

    const handleCopyLink = () => {
        const encodedCode = btoa(code);
        const url = `${window.location.origin}?code=${encodedCode}`;
        navigator.clipboard.writeText(url);
        handleShareClose();
    };

    const handleDownload = () => {
        onDownload();
        handleMoreClose();
    };

    const handleFormat = () => {
        onFormat();
        handleMoreClose();
    };

    const containerVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                staggerChildren: 0.05,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.2 } },
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-md transition-colors duration-300"
        >
            <Box className="px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
                <Box className="flex items-center gap-1">
                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<Play className="w-4 h-4" />}
                            label="Run Code"
                            onClick={onRun}
                            disabled={isRunning || !hasCode}
                            variant="primary"
                            tooltip="Run the code (Ctrl+Enter)"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<Square className="w-4 h-4" />}
                            label={isMobile ? '' : 'Stop'}
                            onClick={onStop}
                            disabled={!isRunning}
                            variant="danger"
                            tooltip="Stop execution"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<RotateCcw className="w-4 h-4" />}
                            label={isMobile ? '' : 'Reset'}
                            onClick={onReset}
                            disabled={!hasCode}
                            variant="secondary"
                            tooltip="Reset code editor"
                        />
                    </motion.div>
                </Box>

                {!isMobile && <Divider orientation="vertical" flexItem className="dark:border-gray-700 mx-1" />}

                <Box className="flex items-center gap-1">
                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<Zap className="w-4 h-4" />}
                            label={isTablet ? '' : 'Format'}
                            onClick={handleFormat}
                            disabled={!hasCode}
                            variant="secondary"
                            tooltip="Format code (Shift+Alt+F)"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<Save className="w-4 h-4" />}
                            label={isTablet ? '' : 'Save'}
                            onClick={onSave}
                            disabled={!hasCode}
                            variant="secondary"
                            tooltip="Save to local storage"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<Share2 className="w-4 h-4" />}
                            label={isMobile ? '' : 'Share'}
                            onClick={handleShareClick}
                            disabled={!hasCode}
                            variant="secondary"
                            tooltip="Share your code"
                        />
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <ToolbarButton
                            icon={<ChevronDown className="w-4 h-4" />}
                            label={isMobile ? '' : 'More'}
                            onClick={handleMoreClick}
                            variant="secondary"
                            tooltip="More options"
                        />
                    </motion.div>
                </Box>

                <motion.div variants={itemVariants}>
                    <ToolbarButton
                        icon={<Settings className="w-4 h-4" />}
                        label={isMobile ? '' : 'Settings'}
                        onClick={onSettings}
                        variant="secondary"
                        tooltip="Open settings"
                    />
                </motion.div>
            </Box>

            <Menu
                anchorEl={shareAnchor}
                open={Boolean(shareAnchor)}
                onClose={handleShareClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{
                    className: 'dark:bg-gray-800 dark:border dark:border-gray-700',
                }}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                >
                    <MenuItem
                        onClick={handleCopyLink}
                        className="dark:text-gray-100 dark:hover:bg-gray-700"
                    >
                        <Copy className="w-4 h-4 mr-2" />
                        <Typography variant="body2">Copy Link</Typography>
                    </MenuItem>

                    <Divider className="dark:bg-gray-700" />

                    <MenuItem
                        onClick={handleShareClose}
                        className="dark:text-gray-100 dark:hover:bg-gray-700"
                    >
                        <GitBranch className="w-4 h-4 mr-2" />
                        <Typography variant="body2">GitHub</Typography>
                    </MenuItem>
                </motion.div>
            </Menu>

            <Menu
                anchorEl={moreAnchor}
                open={Boolean(moreAnchor)}
                onClose={handleMoreClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{
                    className: 'dark:bg-gray-800 dark:border dark:border-gray-700',
                }}
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                >
                    <MenuItem
                        onClick={handleDownload}
                        disabled={!hasCode}
                        className="dark:text-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        <Typography variant="body2">Download Code</Typography>
                    </MenuItem>

                    <MenuItem
                        onClick={handleFormat}
                        disabled={!hasCode}
                        className="dark:text-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
                    >
                        <Code className="w-4 h-4 mr-2" />
                        <Typography variant="body2">Format Code</Typography>
                    </MenuItem>

                    <Divider className="dark:bg-gray-700" />

                    <MenuItem
                        onClick={handleMoreClose}
                        className="dark:text-gray-100 dark:hover:bg-gray-700"
                    >
                        <Typography variant="caption" className="text-gray-500">
                            Language: {language?.name || 'Unknown'}
                        </Typography>
                    </MenuItem>
                </motion.div>
            </Menu>
        </motion.div>
    );
};

export default Toolbar;