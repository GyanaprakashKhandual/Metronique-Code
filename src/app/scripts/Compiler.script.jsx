'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

const CompilerContext = createContext();

export const CompilerProvider = ({ children }) => {
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [executionTime, setExecutionTime] = useState(null);
    const [executionHistory, setExecutionHistory] = useState([]);
    const [currentSession, setCurrentSession] = useState(null);

    const simulateCompilation = useCallback(async (code, language) => {
        setIsRunning(true);
        setError('');
        setOutput('');

        const startTime = performance.now();

        try {
            await new Promise((resolve) => setTimeout(resolve, 800));

            if (!code.trim()) {
                setError('Code cannot be empty');
                setIsRunning(false);
                return;
            }

            const mockOutputs = {
                JavaScript: () => {
                    if (code.includes('console.log')) {
                        const match = code.match(/console\.log\(['"`](.+?)['"`]\)/);
                        return match ? match[1] : 'Hello World!';
                    }
                    if (code.includes('var') || code.includes('let') || code.includes('const')) {
                        return 'Code compiled successfully!';
                    }
                    return 'Program executed successfully';
                },
                Python: () => {
                    if (code.includes('print')) {
                        const match = code.match(/print\(['"`](.+?)['"`]\)/);
                        return match ? match[1] : 'Hello World!';
                    }
                    return 'Program executed successfully';
                },
                Java: () => {
                    if (code.includes('System.out.println')) {
                        const match = code.match(/System\.out\.println\(['"`](.+?)['"`]\)/);
                        return match ? match[1] : 'Hello World!';
                    }
                    return 'Program executed successfully';
                },
                TypeScript: () => 'TypeScript compilation successful!',
                Go: () => 'Program executed successfully',
                Rust: () => 'Binary built and executed successfully',
                C: () => 'Program executed successfully',
                'C++': () => 'Program executed successfully',
                'C#': () => 'Program executed successfully',
                PHP: () => {
                    if (code.includes('echo')) {
                        const match = code.match(/echo\s+['"`](.+?)['"`]/);
                        return match ? match[1] : 'Output';
                    }
                    return 'Script executed successfully';
                },
                HTML: () => 'HTML document rendered',
                CSS: () => 'Stylesheet processed',
                SQL: () => 'Query executed successfully',
            };

            const output = mockOutputs[language?.name]
                ? mockOutputs[language?.name]()
                : 'Program executed successfully';

            setOutput(output);

            const endTime = performance.now();
            const time = Math.round(endTime - startTime);
            setExecutionTime(time);

            const execution = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                language: language?.name || 'Unknown',
                code,
                output,
                error: null,
                time,
                status: 'success',
            };

            setExecutionHistory((prev) => [execution, ...prev].slice(0, 50));
            setCurrentSession(execution);
        } catch (err) {
            const endTime = performance.now();
            const time = Math.round(endTime - startTime);
            setExecutionTime(time);

            setError(err.message || 'An error occurred during execution');

            const execution = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                language: language?.name || 'Unknown',
                code,
                output: null,
                error: err.message,
                time,
                status: 'error',
            };

            setExecutionHistory((prev) => [execution, ...prev].slice(0, 50));
            setCurrentSession(execution);
        } finally {
            setIsRunning(false);
        }
    }, []);

    const stopExecution = useCallback(() => {
        setIsRunning(false);
    }, []);

    const clearOutput = useCallback(() => {
        setOutput('');
        setError('');
        setExecutionTime(null);
    }, []);

    const clearHistory = useCallback(() => {
        setExecutionHistory([]);
        setCurrentSession(null);
    }, []);

    const getExecutionById = useCallback((id) => {
        return executionHistory.find((e) => e.id === id);
    }, [executionHistory]);

    const getExecutionsByLanguage = useCallback((language) => {
        return executionHistory.filter((e) => e.language === language);
    }, [executionHistory]);

    const getSuccessfulExecutions = useCallback(() => {
        return executionHistory.filter((e) => e.status === 'success');
    }, [executionHistory]);

    const getFailedExecutions = useCallback(() => {
        return executionHistory.filter((e) => e.status === 'error');
    }, [executionHistory]);

    const getAverageExecutionTime = useCallback(() => {
        if (executionHistory.length === 0) return 0;
        const total = executionHistory.reduce((sum, e) => sum + e.time, 0);
        return Math.round(total / executionHistory.length);
    }, [executionHistory]);

    const getStatistics = useCallback(() => {
        return {
            totalExecutions: executionHistory.length,
            successfulExecutions: getSuccessfulExecutions().length,
            failedExecutions: getFailedExecutions().length,
            averageTime: getAverageExecutionTime(),
            successRate:
                executionHistory.length > 0
                    ? Math.round(
                        (getSuccessfulExecutions().length / executionHistory.length) * 100
                    )
                    : 0,
        };
    }, [executionHistory, getSuccessfulExecutions, getFailedExecutions, getAverageExecutionTime]);

    const value = {
        output,
        error,
        isRunning,
        executionTime,
        simulateCompilation,
        stopExecution,
        clearOutput,
        executionHistory,
        clearHistory,
        currentSession,
        getExecutionById,
        getExecutionsByLanguage,
        getSuccessfulExecutions,
        getFailedExecutions,
        getAverageExecutionTime,
        getStatistics,
    };

    return (
        <CompilerContext.Provider value={value}>
            {children}
        </CompilerContext.Provider>
    );
};

export const useCompiler = () => {
    const context = useContext(CompilerContext);
    if (!context) {
        throw new Error('useCompiler must be used within CompilerProvider');
    }
    return context;
};