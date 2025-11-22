'use client';

import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Typography,
    Divider,
    Button,
    Tabs,
    Tab,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    X,
    Type,
    Palette,
    Code,
    Zap,
    HardDrive,
    RotateCcw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FontSizeControl from './Fontsize.control';
import ThemeConfig from './Theme.config';

const SettingsPanel = ({ open, onClose, isDarkMode }) => {
    const [tabValue, setTabValue] = useState(0);
    const [hasChanges, setHasChanges] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const handleReset = () => {
        localStorage.clear();
        window.location.reload();
    };

    const handleClose = () => {
        setTabValue(0);
        setHasChanges(false);
        onClose();
    };

    const handleSave = () => {
        setHasChanges(false);
        handleClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            fullScreen={isMobile}
            PaperProps={{
                className: isDarkMode
                    ? 'bg-gray-900 border border-gray-700'
                    : 'bg-white border border-gray-200',
            }}
        >
            <motion.div
                initial={{ opacity: 0, scale: isMobile ? 1 : 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: isMobile ? 1 : 0.95 }}
                transition={{ duration: 0.2 }}
            >
                <DialogTitle className={`${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-gray-50 border-gray-200'} border-b flex items-center justify-between p-4`}>
                    <Box className="flex items-center gap-2">
                        <div className={`p-2 rounded ${isDarkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                            <Zap className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                        </div>
                        <Typography variant="h6" className="font-bold">
                            Settings
                        </Typography>
                    </Box>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleClose}
                        className={`p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors`}
                    >
                        <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                    </motion.button>
                </DialogTitle>

                <Box className={`${isDarkMode ? 'bg-gray-800 border-b border-gray-700' : 'bg-white border-b border-gray-200'}`}>
                    <Tabs
                        value={tabValue}
                        onChange={handleTabChange}
                        className="px-4"
                        sx={{
                            '& .MuiTabs-indicator': {
                                backgroundColor: '#3b82f6',
                            },
                            '& .MuiTab-root': {
                                color: isDarkMode ? '#9ca3af' : '#6b7280',
                                '&.Mui-selected': {
                                    color: isDarkMode ? '#3b82f6' : '#3b82f6',
                                },
                            },
                        }}
                    >
                        <Tab
                            label="Editor"
                            icon={<Code className="w-4 h-4 mr-1" />}
                            iconPosition="start"
                        />
                        <Tab
                            label="Theme"
                            icon={<Palette className="w-4 h-4 mr-1" />}
                            iconPosition="start"
                        />
                        <Tab
                            label="Font"
                            icon={<Type className="w-4 h-4 mr-1" />}
                            iconPosition="start"
                        />
                    </Tabs>
                </Box>

                <DialogContent className={`${isDarkMode ? 'bg-gray-900' : 'bg-white'} p-6`}>
                    <AnimatePresence mode="wait">
                        {tabValue === 0 && (
                            <motion.div
                                key="editor"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="space-y-4"
                            >
                                <Box className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Editor Preferences
                                    </Typography>
                                    <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                                    <Box className="mt-4 space-y-3">
                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Auto-save
                                            </Typography>
                                            <input
                                                type="checkbox"
                                                defaultChecked={true}
                                                className="w-4 h-4 rounded cursor-pointer"
                                            />
                                        </Box>

                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Line Wrapping
                                            </Typography>
                                            <input
                                                type="checkbox"
                                                defaultChecked={true}
                                                className="w-4 h-4 rounded cursor-pointer"
                                            />
                                        </Box>

                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Show Line Numbers
                                            </Typography>
                                            <input
                                                type="checkbox"
                                                defaultChecked={true}
                                                className="w-4 h-4 rounded cursor-pointer"
                                            />
                                        </Box>

                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Code Folding
                                            </Typography>
                                            <input
                                                type="checkbox"
                                                defaultChecked={false}
                                                className="w-4 h-4 rounded cursor-pointer"
                                            />
                                        </Box>
                                    </Box>
                                </Box>

                                <Box className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                                    <Typography variant="subtitle2" className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                        Indentation
                                    </Typography>
                                    <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                                    <Box className="mt-4 space-y-3">
                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Tab Size
                                            </Typography>
                                            <select className={`px-2 py-1 rounded border ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}>
                                                <option value="2">2 spaces</option>
                                                <option value="4" selected>4 spaces</option>
                                                <option value="8">8 spaces</option>
                                            </select>
                                        </Box>

                                        <Box className="flex items-center justify-between">
                                            <Typography variant="body2" className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>
                                                Use Spaces
                                            </Typography>
                                            <input
                                                type="checkbox"
                                                defaultChecked={true}
                                                className="w-4 h-4 rounded cursor-pointer"
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                            </motion.div>
                        )}

                        {tabValue === 1 && (
                            <motion.div
                                key="theme"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ThemeConfig isDarkMode={isDarkMode} />
                            </motion.div>
                        )}

                        {tabValue === 2 && (
                            <motion.div
                                key="font"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <FontSizeControl isDarkMode={isDarkMode} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </DialogContent>

                <DialogActions className={`${isDarkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-gray-50 border-t border-gray-200'} p-4 gap-2`}>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleReset}
                        className={`px-4 py-2 rounded font-semibold text-sm transition-colors flex items-center gap-2 ${isDarkMode ? 'bg-red-900 text-red-200 hover:bg-red-800' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
                    >
                        <RotateCcw className="w-4 h-4" />
                        Reset All
                    </motion.button>

                    <Box className="flex-1" />

                    <Button
                        onClick={handleClose}
                        variant="outlined"
                        className={isDarkMode ? 'border-gray-600 text-gray-300' : ''}
                    >
                        Cancel
                    </Button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSave}
                        className="px-4 py-2 rounded font-semibold text-sm bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                    >
                        Save Changes
                    </motion.button>
                </DialogActions>
            </motion.div>
        </Dialog>
    );
};

export default SettingsPanel;