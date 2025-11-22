'use client';

import React from 'react';
import {
    Box,
    Typography,
    Link,
    Divider,
    useTheme,
    useMediaQuery,
} from '@mui/material';
import { Github, Heart, Code2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = ({ isDarkMode }) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const currentYear = new Date().getFullYear();

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.3,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.3 } },
    };

    return (
        <motion.footer
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className={`transition-colors duration-300 ${isDarkMode
                    ? 'bg-gray-900 border-t border-gray-700'
                    : 'bg-gray-50 border-t border-gray-200'
                }`}
        >
            <Box className="max-w-7xl mx-auto px-4 py-8">
                {!isMobile && (
                    <Box className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                        <motion.div variants={itemVariants}>
                            <Box className="flex items-center gap-2 mb-3">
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
                            <Typography
                                variant="body2"
                                className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'
                                    }`}
                            >
                                An advanced online compiler supporting 50+ programming languages with AI-powered suggestions and local storage.
                            </Typography>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography
                                variant="subtitle2"
                                className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}
                            >
                                Quick Links
                            </Typography>
                            <Box className="space-y-2">
                                <Link
                                    href="#"
                                    className={`block text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    Documentation
                                </Link>
                                <Link
                                    href="#"
                                    className={`block text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    API Reference
                                </Link>
                                <Link
                                    href="#"
                                    className={`block text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    Changelog
                                </Link>
                                <Link
                                    href="#"
                                    className={`block text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    Community
                                </Link>
                            </Box>
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <Typography
                                variant="subtitle2"
                                className={`font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}
                            >
                                Resources
                            </Typography>
                            <Box className="space-y-2">
                                <Link
                                    href="https://github.com"
                                    target="_blank"
                                    className={`flex items-center gap-1 text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <Github className="w-4 h-4" />
                                    GitHub
                                </Link>
                                <Link
                                    href="mailto:support@codesync.com"
                                    className={`flex items-center gap-1 text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Support
                                </Link>
                                <Link
                                    href="#"
                                    className={`flex items-center gap-1 text-sm transition-colors ${isDarkMode
                                            ? 'text-gray-400 hover:text-blue-400'
                                            : 'text-gray-600 hover:text-blue-600'
                                        }`}
                                >
                                    <Heart className="w-4 h-4" />
                                    Sponsor
                                </Link>
                            </Box>
                        </motion.div>
                    </Box>
                )}

                <Divider className={isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} />

                <motion.div variants={itemVariants} className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <Box className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                        <Typography
                            variant="caption"
                            className={`${isDarkMode ? 'text-gray-500' : 'text-gray-600'
                                }`}
                        >
                            © {currentYear} CodeSync. All rights reserved.
                        </Typography>

                        <Box className="hidden md:flex items-center gap-1">
                            <Typography
                                variant="caption"
                                className={`${isDarkMode ? 'text-gray-500' : 'text-gray-600'
                                    }`}
                            >
                                Made with
                            </Typography>
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                            >
                                <Heart className="w-3 h-3 text-red-500" />
                            </motion.div>
                            <Typography
                                variant="caption"
                                className={`${isDarkMode ? 'text-gray-500' : 'text-gray-600'
                                    }`}
                            >
                                by Developers
                            </Typography>
                        </Box>
                    </Box>

                    <Box className="flex items-center gap-4">
                        <Link
                            href="#"
                            className={`text-xs transition-colors ${isDarkMode
                                    ? 'text-gray-500 hover:text-blue-400'
                                    : 'text-gray-600 hover:text-blue-600'
                                }`}
                        >
                            Privacy
                        </Link>
                        <Link
                            href="#"
                            className={`text-xs transition-colors ${isDarkMode
                                    ? 'text-gray-500 hover:text-blue-400'
                                    : 'text-gray-600 hover:text-blue-600'
                                }`}
                        >
                            Terms
                        </Link>
                        <Link
                            href="#"
                            className={`text-xs transition-colors ${isDarkMode
                                    ? 'text-gray-500 hover:text-blue-400'
                                    : 'text-gray-600 hover:text-blue-600'
                                }`}
                        >
                            Cookies
                        </Link>
                    </Box>
                </motion.div>
            </Box>
        </motion.footer>
    );
};

export default Footer;