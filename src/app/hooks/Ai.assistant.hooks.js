/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useCallback } from 'react';

export const useAIAssistant = () => {
    const [suggestions, setSuggestions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [currentInput, setCurrentInput] = useState('');

    const mockSuggestions = {
        JavaScript: [
            { label: 'console.log()', type: 'method', description: 'Logs to console' },
            { label: 'const variable = ', type: 'keyword', description: 'Declare variable' },
            { label: 'function() {}', type: 'keyword', description: 'Function declaration' },
            { label: 'if () {}', type: 'keyword', description: 'Conditional statement' },
            { label: '.map()', type: 'method', description: 'Array map function' },
            { label: '.filter()', type: 'method', description: 'Array filter function' },
            { label: 'async/await', type: 'keyword', description: 'Asynchronous handling' },
            { label: 'Promise', type: 'class', description: 'Promise object' },
        ],
        Python: [
            { label: 'print()', type: 'function', description: 'Print to console' },
            { label: 'def function():', type: 'keyword', description: 'Function definition' },
            { label: 'if:', type: 'keyword', description: 'If statement' },
            { label: 'for loop', type: 'keyword', description: 'For loop' },
            { label: 'import ', type: 'keyword', description: 'Import module' },
            { label: 'class:', type: 'keyword', description: 'Class definition' },
            { label: '[].append()', type: 'method', description: 'List append' },
            { label: 'with open():', type: 'keyword', description: 'File handling' },
        ],
        Java: [
            { label: 'System.out.println()', type: 'method', description: 'Print to console' },
            { label: 'public class', type: 'keyword', description: 'Class definition' },
            { label: 'public static void main', type: 'method', description: 'Main method' },
            { label: 'new ', type: 'keyword', description: 'Create instance' },
            { label: 'if () {}', type: 'keyword', description: 'If statement' },
            { label: 'for loop', type: 'keyword', description: 'For loop' },
            { label: 'private/public', type: 'keyword', description: 'Access modifiers' },
            { label: 'import ', type: 'keyword', description: 'Import class' },
        ],
        TypeScript: [
            { label: 'interface', type: 'keyword', description: 'Define interface' },
            { label: 'type', type: 'keyword', description: 'Define type' },
            { label: ': string', type: 'type', description: 'String type annotation' },
            { label: ': number', type: 'type', description: 'Number type annotation' },
            { label: 'async function', type: 'keyword', description: 'Async function' },
            { label: 'class', type: 'keyword', description: 'Class definition' },
            { label: 'enum', type: 'keyword', description: 'Enum definition' },
            { label: 'readonly', type: 'keyword', description: 'Readonly property' },
        ],
        Go: [
            { label: 'func main()', type: 'function', description: 'Main function' },
            { label: 'package main', type: 'keyword', description: 'Package declaration' },
            { label: 'import', type: 'keyword', description: 'Import package' },
            { label: 'fmt.Println()', type: 'function', description: 'Print to console' },
            { label: 'if', type: 'keyword', description: 'If statement' },
            { label: 'for', type: 'keyword', description: 'For loop' },
            { label: 'type', type: 'keyword', description: 'Type definition' },
            { label: 'interface{}', type: 'type', description: 'Empty interface' },
        ],
        default: [
            { label: 'function', type: 'keyword', description: 'Function declaration' },
            { label: 'if', type: 'keyword', description: 'If statement' },
            { label: 'return', type: 'keyword', description: 'Return statement' },
            { label: 'import', type: 'keyword', description: 'Import/Include' },
            { label: 'class', type: 'keyword', description: 'Class declaration' },
            { label: 'const', type: 'keyword', description: 'Constant declaration' },
            { label: 'var', type: 'keyword', description: 'Variable declaration' },
            { label: 'for', type: 'keyword', description: 'For loop' },
        ],
    };

    const generateSuggestions = useCallback(async (code, language) => {
        setIsLoading(true);
        setError(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 300));

            const languageName = language?.name || 'JavaScript';
            const languageSuggestions = mockSuggestions[languageName] || mockSuggestions.default;

            const filtered = languageSuggestions.filter((s) =>
                s.label.toLowerCase().includes(currentInput.toLowerCase())
            );

            setSuggestions(filtered.slice(0, 8));
        } catch (err) {
            setError(err.message || 'Error generating suggestions');
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    }, [currentInput]);

    const getCodeCompletion = useCallback(async (code, cursorPosition, language) => {
        setIsLoading(true);
        setError(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 200));

            const completions = {
                'console.log': 'console.log()',
                'function': 'function() {\n  \n}',
                'if': 'if () {\n  \n}',
                'for': 'for (let i = 0; i < length; i++) {\n  \n}',
                'const': 'const variable = ',
                'class': 'class ClassName {\n  \n}',
            };

            const words = code.substring(0, cursorPosition).split(/\s+/);
            const lastWord = words[words.length - 1];

            const completion = completions[lastWord] || null;

            return completion;
        } catch (err) {
            setError(err.message || 'Error getting completion');
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getCodeExplanation = useCallback(async (code) => {
        setIsLoading(true);
        setError(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 500));

            const explanations = {
                'console.log': 'Outputs messages to the browser console for debugging.',
                'function': 'Declares a reusable block of code that can be called multiple times.',
                'if': 'Executes a block of code only if a specified condition is true.',
                'for': 'Repeats a block of code a specified number of times.',
                'const': 'Declares a block-scoped variable that cannot be reassigned.',
                'let': 'Declares a block-scoped variable that can be reassigned.',
                'var': 'Declares a variable with function or global scope.',
                'class': 'Defines a blueprint for creating objects with properties and methods.',
            };

            for (const [key, explanation] of Object.entries(explanations)) {
                if (code.includes(key)) {
                    return explanation;
                }
            }

            return 'This code snippet performs operations based on the language syntax.';
        } catch (err) {
            setError(err.message || 'Error explaining code');
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getOptimizationTips = useCallback(async (code, language) => {
        setIsLoading(true);
        setError(null);

        try {
            await new Promise((resolve) => setTimeout(resolve, 400));

            const tips = [];

            if (code.includes('var ')) {
                tips.push('Consider using "const" or "let" instead of "var" for better scoping.');
            }
            if (code.includes('console.log')) {
                tips.push('Remove console.log statements from production code.');
            }
            if (code.split('\n').length > 100) {
                tips.push('Consider breaking this code into smaller functions.');
            }
            if (!code.includes('error') && !code.includes('catch')) {
                tips.push('Add error handling to your code.');
            }
            if (!code.includes('\n')) {
                tips.push('Format your code with proper line breaks for readability.');
            }

            if (tips.length === 0) {
                tips.push('Code looks good! Consider adding comments for clarity.');
            }

            return tips;
        } catch (err) {
            setError(err.message || 'Error getting tips');
            return [];
        } finally {
            setIsLoading(false);
        }
    }, []);

    const clearSuggestions = useCallback(() => {
        setSuggestions([]);
        setCurrentInput('');
        setError(null);
    }, []);

    return {
        suggestions,
        isLoading,
        error,
        currentInput,
        setCurrentInput,
        generateSuggestions,
        getCodeCompletion,
        getCodeExplanation,
        getOptimizationTips,
        clearSuggestions,
    };
};