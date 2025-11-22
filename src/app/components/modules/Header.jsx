'use client';

import React, { useState } from 'react';
import {
    Box,
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Menu,
    MenuItem,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Code2,
    Github,
    ExternalLink,
    Mail,
    Info,
} from 'lucide-react';
import { motion } from 'framer-motion';
import ThemeToggle from '../themeToggle/Theme.toggle';

const Header = ({
    isDarkMode,
    onThemeToggle,
    onOpenSettings,
    selectedLanguage,
}) => {
    const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const handleMobileMenuOpen = (event) => {
        setMobileMenuAnchor(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
        setMobileMenuAnchor(null);
    };

    const headerVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <motion.div
            variants={headerVariants}
            initial="hidden"
            animate="visible"
        >
            <AppBar
                position="sticky"
                className={`shadow-lg transition-colors duration-300 ${isDarkMode
                        ? 'bg-linear-to-r from-gray-900 to-gray-800 border-b border-gray-700'
                        : 'bg-linear-to-r from-blue-50 to-blue-100 border-b border-gray-200'
                    }`}
                elevation={0}
            >
                <Toolbar className="flex items-center justify-between">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <div
                            className={`p-2 rounded-lg ${isDarkMode
                                    ? 'bg-blue-900'
                                    : 'bg-blue-200'
                                }`}
                        >
                            <Code2
                                className={`w-6 h-6 ${isDarkMode
                                        ? 'text-blue-400'
                                        : 'text-blue-600'
                                    }`}
                            />
                        </div>

                        {!isMobile && (
                            <Box>
                                <Typography
                                    variant="h6"
                                    className={`font-bold ${isDarkMode
                                            ? 'text-white'
                                            : 'text-gray-900'
                                        }`}
                                >
                                    CodeSync
                                </Typography>
                                <Typography
                                    variant="caption"
                                    className={`${isDarkMode
                                            ? 'text-gray-400'
                                            : 'text-gray-600'
                                        }`}
                                >
                                    Online Compiler
                                </Typography>
                            </Box>
                        )}
                    </motion.div>

                    {!isMobile && (
                        <Box className="flex items-center gap-1">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <IconButton
                                    size="small"
                                    href="https://github.com"
                                    target="_blank"
                                    className={`transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <Github className="w-5 h-5" />
                                </IconButton>
                            </motion.div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <IconButton
                                    size="small"
                                    href="mailto:support@codesync.com"
                                    className={`transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <Mail className="w-5 h-5" />
                                </IconButton>
                            </motion.div>
                        </Box>
                    )}

                    <Box className="flex items-center gap-2">
                        <ThemeToggle isDarkMode={isDarkMode} onToggle={onThemeToggle} />

                        {isMobile && (
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <IconButton
                                    onClick={handleMobileMenuOpen}
                                    className={`transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <MenuIcon className="w-5 h-5" />
                                </IconButton>
                            </motion.div>
                        )}
                    </Box>
                </Toolbar>

                <Menu
                    anchorEl={mobileMenuAnchor}
                    open={Boolean(mobileMenuAnchor)}
                    onClose={handleMobileMenuClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                        className: isDarkMode
                            ? 'bg-gray-800 border border-gray-700'
                            : 'bg-white border border-gray-200',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2 }}
                    >
                        <MenuItem
                            onClick={() => {
                                onOpenSettings();
                                handleMobileMenuClose();
                            }}
                            className={`${isDarkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-900'}`}
                        >
                            <Info className="w-4 h-4 mr-2" />
                            Settings
                        </MenuItem>

                        <MenuItem
                            component="a"
                            href="https://github.com"
                            target="_blank"
                            className={`${isDarkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-900'}`}
                        >
                            <Github className="w-4 h-4 mr-2" />
                            GitHub
                        </MenuItem>

                        <MenuItem
                            component="a"
                            href="mailto:support@codesync.com"
                            className={`${isDarkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-900'}`}
                        >
                            <Mail className="w-4 h-4 mr-2" />
                            Contact
                        </MenuItem>
                    </motion.div>
                </Menu>
            </AppBar>
        </motion.div>
    );
};

export default Header;