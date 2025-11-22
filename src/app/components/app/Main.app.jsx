/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import React, { useState, useEffect } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import Header from '../modules/Header';
import Footer from '../modules/Footer';
import Sidebar from '../modules/Sidebar';
import SettingsPanel from '../settings/Setting.panel';
import { useTheme as useThemeHook } from '../../hooks/Theme.hooks';
import { useLanguage } from '@/app/scripts/Language.script';
import { useEditor } from '@/app/scripts/Editor.script';

const MainLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useThemeHook();
    const { selectedLanguage, selectLanguage, recentLanguages, favoriteLanguages } = useLanguage();
    const { code, saveCode } = useEditor();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    useEffect(() => {
        if (isMobile) {
            setSidebarOpen(false);
        }
    }, [isMobile]);

    const layoutVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.3,
                staggerChildren: 0.1,
            },
        },
    };

    const contentVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <motion.div
            variants={layoutVariants}
            initial="hidden"
            animate="visible"
            className={`flex flex-col h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900' : 'bg-white'
                }`}
        >
            <Header
                isDarkMode={isDarkMode}
                onThemeToggle={toggleTheme}
                onOpenSettings={() => setSettingsOpen(true)}
                selectedLanguage={selectedLanguage}
            />

            <Box className="flex flex-1 overflow-hidden">
                {!isMobile && (
                    <motion.div
                        initial={{ x: -250 }}
                        animate={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-64"
                    >
                        <Sidebar
                            isDarkMode={isDarkMode}
                            isOpen={true}
                            onClose={() => setSidebarOpen(false)}
                            recentLanguages={recentLanguages}
                            favoriteLanguages={favoriteLanguages}
                            onLanguageSelect={selectLanguage}
                            onOpenSettings={() => setSettingsOpen(true)}
                        />
                    </motion.div>
                )}

                {isMobile && sidebarOpen && (
                    <motion.div
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        transition={{ duration: 0.3 }}
                        className="absolute left-0 top-0 z-40 h-full"
                    >
                        <Sidebar
                            isDarkMode={isDarkMode}
                            isOpen={sidebarOpen}
                            onClose={() => setSidebarOpen(false)}
                            recentLanguages={recentLanguages}
                            favoriteLanguages={favoriteLanguages}
                            onLanguageSelect={selectLanguage}
                            onOpenSettings={() => setSettingsOpen(true)}
                        />
                    </motion.div>
                )}

                <motion.main
                    variants={contentVariants}
                    className="flex-1 overflow-y-auto"
                >
                    {children}
                </motion.main>

                {isMobile && sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSidebarOpen(false)}
                        className="fixed inset-0 bg-black bg-opacity-50 z-30"
                    />
                )}
            </Box>

            {!isMobile && <Footer isDarkMode={isDarkMode} />}

            <SettingsPanel
                open={settingsOpen}
                onClose={() => setSettingsOpen(false)}
                isDarkMode={isDarkMode}
            />
        </motion.div>
    );
};

export default MainLayout;