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
};

const explanations = {
    'console.log': 'Outputs messages to the browser console for debugging.',
    'function': 'Declares a reusable block of code that can be called multiple times.',
    'if': 'Executes a block of code only if a specified condition is true.',
    'for': 'Repeats a block of code a specified number of times.',
    'const': 'Declares a block-scoped variable that cannot be reassigned.',
    'let': 'Declares a block-scoped variable that can be reassigned.',
    'var': 'Declares a variable with function or global scope.',
    'class': 'Defines a blueprint for creating objects with properties and methods.',
    'async': 'Declares an asynchronous function that returns a promise.',
    'await': 'Pauses execution until a promise is resolved.',
    'try': 'Defines a block of code to be tested for errors during execution.',
    'catch': 'Defines a block of code to handle errors from try block.',
};

export const aiService = {
    async generateSuggestions(code, language, input) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const languageName = language?.name || 'JavaScript';
                const suggestions = mockSuggestions[languageName] || mockSuggestions.JavaScript;

                const filtered = suggestions
                    .filter((s) =>
                        input ? s.label.toLowerCase().includes(input.toLowerCase()) : true
                    )
                    .slice(0, 8);

                resolve(filtered);
            }, 200);
        });
    },

    async getCodeCompletion(code, cursorPosition, language) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const beforeCursor = code.substring(0, cursorPosition);
                const words = beforeCursor.split(/[\s\(\)\[\]\{\},;:]/);
                const lastWord = words[words.length - 1];

                const completions = {
                    console: 'console.log()',
                    function: 'function() {\n  \n}',
                    if: 'if () {\n  \n}',
                    for: 'for (let i = 0; i < length; i++) {\n  \n}',
                    const: 'const variable = ',
                    let: 'let variable = ',
                    class: 'class ClassName {\n  \n}',
                    async: 'async function() {\n  \n}',
                };

                resolve(completions[lastWord] || null);
            }, 150);
        });
    },

    async explainCode(code) {
        return new Promise((resolve) => {
            setTimeout(() => {
                for (const [keyword, explanation] of Object.entries(explanations)) {
                    if (code.includes(keyword)) {
                        resolve(explanation);
                        return;
                    }
                }

                resolve('This code snippet performs operations based on the language syntax.');
            }, 300);
        });
    },

    async getOptimizationTips(code, language) {
        return new Promise((resolve) => {
            setTimeout(() => {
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

                if (code.length > 1000 && !code.includes('\n')) {
                    tips.push('Format your code with proper line breaks for readability.');
                }

                if (code.includes('while(true)')) {
                    tips.push('Avoid infinite loops. Ensure loop has a termination condition.');
                }

                if (tips.length === 0) {
                    tips.push('Code looks good! Consider adding comments for clarity.');
                }

                resolve(tips.slice(0, 5));
            }, 400);
        });
    },

    async detectBugs(code, language) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const bugs = [];

                if (code.includes('==') && !code.includes('===')) {
                    bugs.push({
                        severity: 'warning',
                        message: 'Avoid using == for comparison. Use === for strict equality.',
                        line: code.split('\n').findIndex((line) => line.includes('==')),
                    });
                }

                const openBraces = (code.match(/{/g) || []).length;
                const closeBraces = (code.match(/}/g) || []).length;
                if (openBraces !== closeBraces) {
                    bugs.push({
                        severity: 'error',
                        message: 'Mismatched braces detected.',
                        line: 0,
                    });
                }

                const undefinedVars = code.match(/[a-zA-Z_]\w*(?=\s*[+\-*/%=])/g) || [];
                if (undefinedVars.length > 0 && !code.includes('let ') && !code.includes('const ')) {
                    bugs.push({
                        severity: 'warning',
                        message: 'Declare variables before use.',
                        line: 0,
                    });
                }

                resolve(bugs);
            }, 350);
        });
    },

    async analyzeComplexity(code) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const lines = code.split('\n').length;
                const loops = (code.match(/for\s*\(|while\s*\(|\.forEach|\.map|\.filter/g) || []).length;
                const conditionals = (code.match(/if\s*\(|else|switch/g) || []).length;
                const functions = (code.match(/function|const.*=\s*\(|=>|def\s+/g) || []).length;

                let complexity = 'O(1)';
                if (loops === 1) complexity = 'O(n)';
                if (loops === 2) complexity = 'O(n²)';
                if (loops > 2) complexity = 'O(n³+)';

                resolve({
                    lines,
                    loops,
                    conditionals,
                    functions,
                    estimatedComplexity: complexity,
                    readabilityScore: Math.max(0, 100 - lines - conditionals * 5 - loops * 10),
                });
            }, 250);
        });
    },

    async generateDocumentation(code, language) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const functions = code.match(/function\s+(\w+)|const\s+(\w+)\s*=\s*(?:async\s*)?\(/g) || [];
                const doc = {
                    summary: `This ${language?.name} code contains ${functions.length} function(s).`,
                    functions: functions.map((f) => ({
                        name: f.replace(/function\s+|const\s+|=\s*|\(|async\s*/g, '').trim(),
                        description: 'Function description here',
                        parameters: [],
                        returns: 'void',
                    })),
                    notes: 'Add more documentation as needed.',
                };

                resolve(doc);
            }, 300);
        });
    },

    async getRefacturingSuggestions(code, language) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const suggestions = [];

                if (code.includes('var ')) {
                    suggestions.push('Replace "var" with "const" or "let"');
                }

                if (code.includes('==')) {
                    suggestions.push('Use strict equality (===) instead of (==)');
                }

                if (code.length > 500 && code.split('\n').length < 10) {
                    suggestions.push('Break long lines into multiple lines for readability');
                }

                if (code.includes('function') && !code.includes('//')) {
                    suggestions.push('Add comments to explain function purpose');
                }

                if (!code.includes('try') && code.includes('async')) {
                    suggestions.push('Add error handling to async operations');
                }

                resolve(suggestions.slice(0, 5));
            }, 350);
        });
    },

    async codeReview(code, language) {
        return new Promise((resolve) => {
            setTimeout(async () => {
                const [bugs, tips, complexity, refactoring] = await Promise.all([
                    this.detectBugs(code, language),
                    this.getOptimizationTips(code, language),
                    this.analyzeComplexity(code),
                    this.getRefacturingSuggestions(code, language),
                ]);

                resolve({
                    bugs,
                    tips,
                    complexity,
                    refactoring,
                    overallScore: Math.max(
                        0,
                        100 - bugs.length * 10 - refactoring.length * 5 + complexity.readabilityScore / 2
                    ),
                    timestamp: new Date().toISOString(),
                });
            }, 500);
        });
    },
};