'use client';

import React, { useState, useCallback } from 'react';
import { Box, Grid, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import MainLayout from './components/app/Main.app';
import LanguageSelector from './components/languageSelector/Language.selector';
import CodeEditor from './components/editor/Code.editor';
import OutputConsole from './components/outputConsole/Output.console';
import Toolbar from './components/toolbar/Toolbar';
import TabSuggestions from './components/aITabSuggetions/Tab.suggrestion';
import Toast from './components/assets/Toast.asset';
import { useLanguage } from './scripts/Language.script';
import { useEditor } from './scripts/Editor.script';
import { useCompiler } from './scripts/Compiler.script';
import { useTheme as useThemeHook } from './hooks/Theme.hooks';
import { useTabSuggestions } from './hooks/Tab.suggestion.hooks';
import { compilerService } from './service/Compile.service';
import { storageService } from './service/Storage.service';

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('info');
  const [tabSuggestionsOpen, setTabSuggestionsOpen] = useState(false);

  const { isDarkMode } = useThemeHook();
  const { selectedLanguage, selectLanguage } = useLanguage();
  const { code, setCode, saveCode, resetCode, isCodeModified } = useEditor();
  const {
    output,
    error,
    isRunning,
    executionTime,
    simulateCompilation,
    clearOutput,
  } = useCompiler();

  const {
    suggestions,
    isOpen: suggestionsOpen,
    selectedIndex,
    isLoading: suggestionsLoading,
    fetchTabSuggestions,
    navigateSuggestions,
    closeSuggestions,
  } = useTabSuggestions();

  const showToast = useCallback((message, type = 'info') => {
    setToastMessage(message);
    setToastType(type);
    setToastOpen(true);
  }, []);

  const handleRun = useCallback(async () => {
    if (!code.trim()) {
      showToast('Please enter some code', 'warning');
      return;
    }

    const result = await simulateCompilation(code, selectedLanguage);

    if (result.success) {
      showToast('Code executed successfully', 'success');
    } else {
      showToast(`Execution failed: ${result.error}`, 'error');
    }
  }, [code, selectedLanguage, simulateCompilation, showToast]);

  const handleSave = useCallback(() => {
    saveCode();
    storageService.saveCode(selectedLanguage?.name, code);
    showToast('Code saved successfully', 'success');
  }, [code, selectedLanguage, saveCode, showToast]);

  const handleReset = useCallback(() => {
    resetCode();
    clearOutput();
    showToast('Code reset', 'info');
  }, [resetCode, clearOutput, showToast]);

  const handleFormat = useCallback(() => {
    try {
      const formatted = compilerService.formatCode(code, selectedLanguage);
      setCode(formatted);
      showToast('Code formatted successfully', 'success');
    } catch (err) {
      showToast('Failed to format code', 'error');
    }
  }, [code, selectedLanguage, setCode, showToast]);

  const handleDownload = useCallback(() => {
    const filename = `code.${compilerService.getLanguageExtension(selectedLanguage?.name)}`;
    const element = document.createElement('a');
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showToast('Code downloaded', 'success');
  }, [code, selectedLanguage, showToast]);

  const handleShare = useCallback(() => {
    const encodedCode = btoa(code);
    const url = `${window.location.origin}?code=${encodedCode}`;
    navigator.clipboard.writeText(url);
    showToast('Link copied to clipboard', 'success');
  }, [code, showToast]);

  const handleLanguageChange = useCallback((language) => {
    selectLanguage(language);
    storageService.saveRecentLanguage(language);
    showToast(`Switched to ${language.name}`, 'info');
  }, [selectLanguage, showToast]);

  const handleCodeChange = useCallback((newCode) => {
    setCode(newCode);

    if (newCode.length > 0 && newCode.length % 10 === 0) {
      fetchTabSuggestions(newCode.slice(-20), selectedLanguage);
    }
  }, [setCode, selectedLanguage, fetchTabSuggestions]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <MainLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full h-full"
      >
        <Box className="h-full flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LanguageSelector
              selectedLanguage={selectedLanguage}
              onLanguageChange={handleLanguageChange}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            <Toolbar
              onRun={handleRun}
              onStop={() => { }}
              onReset={handleReset}
              onSettings={() => { }}
              onShare={handleShare}
              onSave={handleSave}
              onDownload={handleDownload}
              onFormat={handleFormat}
              isRunning={isRunning}
              hasCode={code.length > 0}
              isDarkMode={isDarkMode}
              language={selectedLanguage}
              code={code}
            />
          </motion.div>

          <Grid
            container
            spacing={2}
            className="flex-1 p-4 overflow-hidden"
            sx={{ height: 'calc(100% - 200px)' }}
          >
            <Grid
              item
              xs={12}
              md={6}
              lg={6}
              className="overflow-hidden"
              sx={{ height: '100%' }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="h-full"
              >
                <CodeEditor
                  code={code}
                  setCode={handleCodeChange}
                  language={selectedLanguage}
                  isDarkMode={isDarkMode}
                  onRun={handleRun}
                  isRunning={isRunning}
                />
              </motion.div>
            </Grid>

            <Grid
              item
              xs={12}
              md={6}
              lg={6}
              className="overflow-hidden"
              sx={{ height: '100%' }}
            >
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="h-full"
              >
                <OutputConsole
                  output={output}
                  error={error}
                  isLoading={isRunning}
                  executionTime={executionTime}
                  isDarkMode={isDarkMode}
                  onClear={clearOutput}
                  language={selectedLanguage}
                />
              </motion.div>
            </Grid>
          </Grid>
        </Box>

        <TabSuggestions
          isOpen={tabSuggestionsOpen}
          onClose={() => setTabSuggestionsOpen(false)}
          suggestions={suggestions}
          selectedIndex={selectedIndex}
          onSelectSuggestion={(suggestion) => {
            setCode(code + suggestion.value);
            closeSuggestions();
          }}
          isLoading={suggestionsLoading}
          isDarkMode={isDarkMode}
          language={selectedLanguage}
        />

        <Toast
          isOpen={toastOpen}
          onClose={() => setToastOpen(false)}
          message={toastMessage}
          type={toastType}
          isDarkMode={isDarkMode}
          position="bottom-right"
        />
      </motion.div>
    </MainLayout>
  );
}