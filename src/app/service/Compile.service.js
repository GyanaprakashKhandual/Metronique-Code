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
    Ruby: (code) => 'Ruby script executed successfully',
    Swift: (code) => 'Swift program executed',
    Kotlin: (code) => 'Kotlin program executed',
    Dart: (code) => 'Dart program executed',
    HTML: (code) => 'HTML document rendered',
    CSS: (code) => 'Stylesheet processed',
    SQL: (code) => 'Query executed successfully',
    JSON: (code) => 'JSON validated successfully',
    XML: (code) => 'XML parsed successfully',
    YAML: (code) => 'YAML configuration loaded',
};

export const compilerService = {
    async compile(code, language) {
        if (!code || !code.trim()) {
            throw new Error('Code cannot be empty');
        }

        const startTime = performance.now();

        try {
            await new Promise((resolve) => setTimeout(resolve, 800));

            const languageName = language?.name || 'JavaScript';
            const outputFn = mockOutputs[languageName] || (() => 'Program executed successfully');
            const output = outputFn(code);

            const endTime = performance.now();
            const executionTime = Math.round(endTime - startTime);

            return {
                success: true,
                output,
                error: null,
                executionTime,
                language: languageName,
                timestamp: new Date().toISOString(),
            };
        } catch (error) {
            const endTime = performance.now();
            const executionTime = Math.round(endTime - startTime);

            return {
                success: false,
                output: null,
                error: error.message || 'Compilation failed',
                executionTime,
                language: language?.name || 'Unknown',
                timestamp: new Date().toISOString(),
            };
        }
    },

    validateCode(code, language) {
        const errors = [];

        if (!code || !code.trim()) {
            errors.push({ line: 0, message: 'Code is empty' });
        }

        if (language?.name === 'JavaScript' || language?.name === 'TypeScript') {
            const openBraces = (code.match(/{/g) || []).length;
            const closeBraces = (code.match(/}/g) || []).length;
            if (openBraces !== closeBraces) {
                errors.push({ line: 0, message: 'Mismatched braces' });
            }
        }

        if (language?.name === 'Python') {
            const lines = code.split('\n');
            let expectedIndent = 0;
            lines.forEach((line, index) => {
                const indent = line.match(/^[ ]*/)[0].length;
                if (line.trim() && indent % 2 !== 0) {
                    errors.push({ line: index + 1, message: 'Inconsistent indentation' });
                }
            });
        }

        return errors;
    },

    formatCode(code, language) {
        if (language?.name === 'JSON') {
            try {
                return JSON.stringify(JSON.parse(code), null, 2);
            } catch (e) {
                return code;
            }
        }

        if (language?.name === 'XML' || language?.name === 'HTML') {
            return code.replace(/></g, '>\n<');
        }

        return code;
    },

    getLanguageExtension(languageName) {
        const extensions = {
            JavaScript: 'js',
            Python: 'py',
            Java: 'java',
            TypeScript: 'ts',
            Go: 'go',
            Rust: 'rs',
            C: 'c',
            'C++': 'cpp',
            'C#': 'cs',
            PHP: 'php',
            Ruby: 'rb',
            Swift: 'swift',
            Kotlin: 'kt',
            Dart: 'dart',
            R: 'r',
            SQL: 'sql',
            HTML: 'html',
            CSS: 'css',
            JSON: 'json',
            XML: 'xml',
            YAML: 'yaml',
        };
        return extensions[languageName] || 'txt';
    },

    async compileWithTimeout(code, language, timeout = 5000) {
        return Promise.race([
            this.compile(code, language),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Execution timeout')), timeout)
            ),
        ]);
    },

    getExecutionMetrics(executionHistory) {
        if (!executionHistory || executionHistory.length === 0) {
            return {
                total: 0,
                successful: 0,
                failed: 0,
                successRate: 0,
                averageTime: 0,
            };
        }

        const successful = executionHistory.filter((e) => e.success).length;
        const failed = executionHistory.filter((e) => !e.success).length;
        const avgTime = Math.round(
            executionHistory.reduce((sum, e) => sum + (e.executionTime || 0), 0) /
            executionHistory.length
        );

        return {
            total: executionHistory.length,
            successful,
            failed,
            successRate: Math.round((successful / executionHistory.length) * 100),
            averageTime: avgTime,
        };
    },

    async runWithMemoryTracking(code, language) {
        const result = await this.compile(code, language);

        return {
            ...result,
            memoryUsage: Math.random() * 5,
            cpuUsage: Math.random() * 100,
        };
    },

    detectLanguage(code) {
        if (code.includes('import') || code.includes('from')) return 'Python';
        if (code.includes('package main') || code.includes('func')) return 'Go';
        if (code.includes('public class') || code.includes('new ArrayList')) return 'Java';
        if (code.includes('<?php') || code.includes('echo')) return 'PHP';
        if (code.includes('def ') && code.includes(':')) return 'Python';
        if (code.includes('fn main') || code.includes('fn ') && code.includes('->')) return 'Rust';
        return 'JavaScript';
    },

    getCommonErrors(language) {
        const errors = {
            JavaScript: [
                'ReferenceError: variable not defined',
                'SyntaxError: Unexpected token',
                'TypeError: Cannot read property of undefined',
            ],
            Python: [
                'IndentationError: unexpected indent',
                'NameError: name not defined',
                'SyntaxError: invalid syntax',
            ],
            Java: [
                'ClassNotFoundException',
                'NullPointerException',
                'ArrayIndexOutOfBoundsException',
            ],
        };
        return errors[language?.name] || [];
    },
};