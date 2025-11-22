'use client';

import React, { useState } from 'react';
import {
    Drawer,
    Box,
    Typography,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    IconButton,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    X,
    Code2,
    History,
    Star,
    Settings,
    HelpCircle,
    ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({
    isDarkMode,
    isOpen,
    onClose,
    recentLanguages,
    favoriteLanguages,
    onLanguageSelect,
    onOpenSettings,
}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const containerVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.3,
                staggerChildren: 0.05,
                delayChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.2 } },
    };

    return (
        <Drawer
            anchor="left"
            open={isOpen}
            onClose={onClose}
            variant={isMobile ? 'temporary' : 'permanent'}
            PaperProps={{
                className: isDarkMode
                    ? 'bg-gray-800 border-r border-gray-700'
                    : 'bg-white border-r border-gray-200',
            }}
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="w-64 h-full flex flex-col"
            >
                <Box className={`p-4 flex items-center justify-between border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <Box className="flex items-center gap-2">
                        <Code2
                            className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'
                                }`}
                        />
                        <Typography
                            variant="subtitle2"
                            className={`font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'
                                }`}
                        >
                            CodeSync
                        </Typography>
                    </Box>

                    {isMobile && (
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={onClose}
                            className={`p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors`}
                        >
                            <X
                                className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}
                            />
                        </motion.button>
                    )}
                </Box>

                <Box className="flex-1 overflow-y-auto">
                    {favoriteLanguages && favoriteLanguages.length > 0 && (
                        <motion.div variants={itemVariants}>
                            <Box className={`p-3 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                <Box className="flex items-center gap-1 mb-2">
                                    <Star className={`w-4 h-4 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                                    <Typography
                                        variant="caption"
                                        className={`font-bold ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                            }`}
                                    >
                                        Favorites
                                    </Typography>
                                </Box>

                                <List className="p-0">
                                    {favoriteLanguages.slice(0, 5).map((lang) => (
                                        <motion.div
                                            key={lang.id}
                                            whileHover={{ x: 4 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ListItemButton
                                                onClick={() => {
                                                    onLanguageSelect(lang);
                                                    isMobile && onClose();
                                                }}
                                                className={`py-1 px-2 rounded text-sm ${isDarkMode
                                                        ? 'hover:bg-gray-600 text-gray-200'
                                                        : 'hover:bg-gray-100 text-gray-900'
                                                    }`}
                                            >
                                                <ListItemIcon className="min-w-fit pr-2">
                                                    <span className="text-lg">{lang.icon}</span>
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={lang.name}
                                                    primaryTypographyProps={{
                                                        variant: 'body2',
                                                        className: 'font-medium',
                                                    }}
                                                />
                                            </ListItemButton>
                                        </motion.div>
                                    ))}
                                </List>
                            </Box>
                        </motion.div>
                    )}

                    <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                    {recentLanguages && recentLanguages.length > 0 && (
                        <motion.div variants={itemVariants}>
                            <Box className="p-3">
                                <Box className="flex items-center gap-1 mb-2">
                                    <History className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                                    <Typography
                                        variant="caption"
                                        className={`font-bold ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                            }`}
                                    >
                                        Recent
                                    </Typography>
                                </Box>

                                <List className="p-0">
                                    {recentLanguages.slice(0, 8).map((lang) => (
                                        <motion.div
                                            key={lang.id}
                                            whileHover={{ x: 4 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ListItemButton
                                                onClick={() => {
                                                    onLanguageSelect(lang);
                                                    isMobile && onClose();
                                                }}
                                                className={`py-1 px-2 rounded text-sm flex items-center gap-2 ${isDarkMode
                                                        ? 'hover:bg-gray-700 text-gray-300'
                                                        : 'hover:bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                <span className="text-lg">{lang.icon}</span>
                                                <span className="flex-1 text-sm">{lang.name}</span>
                                                <ChevronRight className="w-3 h-3 opacity-50" />
                                            </ListItemButton>
                                        </motion.div>
                                    ))}
                                </List>
                            </Box>
                        </motion.div>
                    )}

                    <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                    <motion.div variants={itemVariants}>
                        <Box className="p-3">
                            <Typography
                                variant="caption"
                                className={`font-bold block mb-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                    }`}
                            >
                                Categories
                            </Typography>

                            <List className="p-0 space-y-1">
                                {[
                                    { icon: '🌐', name: 'Web' },
                                    { icon: '⚙️', name: 'Backend' },
                                    { icon: '📱', name: 'Mobile' },
                                    { icon: '🗄️', name: 'Database' },
                                    { icon: '🔐', name: 'Blockchain' },
                                ].map((category) => (
                                    <motion.div
                                        key={category.name}
                                        whileHover={{ x: 4 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ListItemButton
                                            className={`py-1 px-2 rounded text-sm flex items-center gap-2 ${isDarkMode
                                                    ? 'hover:bg-gray-700 text-gray-300'
                                                    : 'hover:bg-gray-100 text-gray-700'
                                                }`}
                                        >
                                            <span className="text-lg">{category.icon}</span>
                                            <span className="flex-1 text-sm">{category.name}</span>
                                        </ListItemButton>
                                    </motion.div>
                                ))}
                            </List>
                        </Box>
                    </motion.div>
                </Box>

                <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                <motion.div variants={itemVariants} className="p-3 space-y-2">
                    <motion.button
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onOpenSettings}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors ${isDarkMode
                                ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                                : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                            }`}
                    >
                        <Settings className="w-4 h-4" />
                        Settings
                    </motion.button>

                    <motion.button
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors ${isDarkMode
                                ? 'hover:bg-gray-700 text-gray-300'
                                : 'hover:bg-gray-100 text-gray-700'
                            }`}
                    >
                        <HelpCircle className="w-4 h-4" />
                        Help & Docs
                    </motion.button>
                </motion.div>
            </motion.div>
        </Drawer>
    );
};

export default Sidebar;