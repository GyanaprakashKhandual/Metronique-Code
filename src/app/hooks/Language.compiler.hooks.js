/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useCallback } from 'react';

export const useLanguageCompiler = () => {
    const [output, setOutput] = useState('');
    const [error, setError] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [executionTime, setExecutionTime] = useState(null);
    const [executionHistory, setExecutionHistory] = useState([]);

    const mockOutputs = {
        JavaScript: (code) => {
            if (code.includes('console.log')) {
                const match = code.match(/console\.log\(['"`](.+?)['"`]\)/);
                return match ? match[1] : 'Hello World!';
            }
            if (code.includes('var') || code.includes('let') || code.includes('const')) {
                return 'Code compiled successfully!';
            }
            return 'Program executed successfully';
        },
        Python: (code) => {
            if (code.includes('print')) {
                const match = code.match(/print\(['"`](.+?)['"`]\)/);
                return match ? match[1] : 'Hello World!';
            }
            return 'Program executed successfully';
        },
        Java: (code) => {
            if (code.includes('System.out.println')) {
                const match = code.match(/System\.out\.println\(['"`](.+?)['"`]\)/);
                return match ? match[1] : 'Hello World!';
            }
            return 'Program executed successfully';
        },
        TypeScript: (code) => 'TypeScript compilation successful!',
        Go: (code) => 'Program executed successfully',
        Rust: (code) => 'Binary built and executed successfully',
        C: (code) => 'Program executed successfully',
        'C++': (code) => 'Program executed successfully',
        'C#': (code) => 'Program executed successfully',
        PHP: (code) => {
            if (code.includes('echo')) {
                const match = code.match(/echo\s+['"`](.+?)['"`]/);
                return match ? match[1] : 'Output';
            }
            return 'Script executed successfully';
        },
        HTML: (code) => 'HTML document rendered',
        CSS: (code) => 'Stylesheet processed',
        SQL: (code) => 'Query executed successfully',
    };

    const compileAndRun = useCallback(async (code, language) => {
        setIsRunning(true);
        setError('');
        setOutput('');

        const startTime = performance.now();

        try {
            await new Promise((resolve) => setTimeout(resolve, 800));

            if (!code.trim()) {
                throw new Error('Code cannot be empty');
            }

            const languageName = language?.name || 'JavaScript';
            const outputFn = mockOutputs[languageName] || (() => 'Program executed successfully');
            const result = outputFn(code);

            setOutput(result);

            const endTime = performance.now();
            const time = Math.round(endTime - startTime);
            setExecutionTime(time);

            const execution = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                language: languageName,
                code,
                output: result,
                error: null,
                time,
                status: 'success',
            };

            setExecutionHistory((prev) => [execution, ...prev].slice(0, 50));

            return { success: true, output: result, time };
        } catch (err) {
            const endTime = performance.now();
            const time = Math.round(endTime - startTime);
            setExecutionTime(time);

            const errorMessage = err.message || 'An error occurred during execution';
            setError(errorMessage);

            const execution = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                language: language?.name || 'Unknown',
                code,
                output: null,
                error: errorMessage,
                time,
                status: 'error',
            };

            setExecutionHistory((prev) => [execution, ...prev].slice(0, 50));

            return { success: false, error: errorMessage, time };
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
    }, []);

    const getStatistics = useCallback(() => {
        const successful = executionHistory.filter((e) => e.status === 'success').length;
        const failed = executionHistory.filter((e) => e.status === 'error').length;
        const avgTime =
            executionHistory.length > 0
                ? Math.round(executionHistory.reduce((sum, e) => sum + e.time, 0) / executionHistory.length)
                : 0;

        return {
            total: executionHistory.length,
            successful,
            failed,
            successRate: executionHistory.length > 0 ? Math.round((successful / executionHistory.length) * 100) : 0,
            averageTime: avgTime,
        };
    }, [executionHistory]);

    return {
        output,
        error,
        isRunning,
        executionTime,
        executionHistory,
        compileAndRun,
        stopExecution,
        clearOutput,
        clearHistory,
        getStatistics,
    };
};