const languageMap = {
    JavaScript: 'javascript',
    Python: 'python',
    Java: 'java',
    TypeScript: 'typescript',
    Go: 'go',
    Rust: 'rust',
    C: 'c',
    'C++': 'cpp',
    'C#': 'csharp',
    PHP: 'php',
    Ruby: 'ruby',
    Swift: 'swift',
    Kotlin: 'kotlin',
    Dart: 'dart',
    R: 'r',
    MATLAB: 'matlab',
    Scala: 'scala',
    Groovy: 'groovy',
    Perl: 'perl',
    Lua: 'lua',
    Haskell: 'haskell',
    Erlang: 'erlang',
    Elixir: 'elixir',
    Clojure: 'clojure',
    'F#': 'fsharp',
    OCaml: 'ocaml',
    Lisp: 'lisp',
    Scheme: 'scheme',
    Prolog: 'prolog',
    SQL: 'sql',
    HTML: 'html',
    CSS: 'css',
    XML: 'xml',
    JSON: 'json',
    YAML: 'yaml',
    TOML: 'toml',
    Markdown: 'markdown',
    Shell: 'bash',
    PowerShell: 'powershell',
    Batch: 'batch',
    'Vim Script': 'vim',
    'VB.NET': 'vbnet',
    Delphi: 'delphi',
    'Objective-C': 'objectivec',
    Assembly: 'x86asm',
    WebAssembly: 'wasm',
    Solidity: 'solidity',
    Move: 'move',
    Circom: 'circom',
    GLSL: 'glsl',
};

const themes = {
    light: {
        keyword: '#d946ef',
        string: '#15803d',
        number: '#ea580c',
        comment: '#6b7280',
        function: '#0369a1',
        className: '#7c3aed',
        operator: '#374151',
        punctuation: '#374151',
    },
    dark: {
        keyword: '#c084fc',
        string: '#86efac',
        number: '#fb923c',
        comment: '#64748b',
        function: '#38bdf8',
        className: '#d8b4fe',
        operator: '#cbd5e1',
        punctuation: '#cbd5e1',
    },
};

export const syntaxHighlighter = {
    getLanguage(languageName) {
        return languageMap[languageName] || 'plaintext';
    },

    highlightCode(code, language, isDarkMode = false) {
        const hlCode = code;
        const theme = isDarkMode ? themes.dark : themes.light;

        let highlightedCode = hlCode;

        const rules = [
            {
                pattern: /\b(function|const|let|var|if|else|for|while|return|class|import|export|async|await)\b/g,
                replacement: `<span style="color: ${theme.keyword}">$1</span>`,
            },
            {
                pattern: /"([^"])*"|'([^'])*'/g,
                replacement: `<span style="color: ${theme.string}">$&</span>`,
            },
            {
                pattern: /\b\d+\b/g,
                replacement: `<span style="color: ${theme.number}">$&</span>`,
            },
            {
                pattern: /\/\/.*$/gm,
                replacement: `<span style="color: ${theme.comment}">$&</span>`,
            },
            {
                pattern: /\/\*[\s\S]*?\*\//g,
                replacement: `<span style="color: ${theme.comment}">$&</span>`,
            },
        ];

        rules.forEach((rule) => {
            highlightedCode = highlightedCode.replace(rule.pattern, rule.replacement);
        });

        return highlightedCode;
    },

    detectLanguage(code) {
        if (code.includes('<?php') || code.includes('->')) return 'PHP';
        if (code.includes('import') || code.includes('from')) return 'Python';
        if (code.includes('package main')) return 'Go';
        if (code.includes('public class')) return 'Java';
        if (code.includes('def ') && code.includes(':')) return 'Python';
        if (code.includes('fn main')) return 'Rust';
        if (code.includes('console.log') || code.includes('const ')) return 'JavaScript';
        return 'plaintext';
    },

    getTokens(code, language) {
        const tokens = [];
        const languageId = this.getLanguage(language);

        code.split('\n').forEach((line, lineNum) => {
            let lineTokens = [];
            let index = 0;

            while (index < line.length) {
                if (line[index] === ' ') {
                    lineTokens.push({ type: 'whitespace', value: ' ' });
                    index++;
                } else if (line[index] === '\t') {
                    lineTokens.push({ type: 'tab', value: '\t' });
                    index++;
                } else if (line.match(/\d/)) {
                    const match = line.slice(index).match(/^\d+/);
                    if (match) {
                        lineTokens.push({ type: 'number', value: match[0] });
                        index += match[0].length;
                    }
                } else {
                    lineTokens.push({ type: 'text', value: line[index] });
                    index++;
                }
            }

            tokens.push({
                line: lineNum + 1,
                tokens: lineTokens,
            });
        });

        return tokens;
    },

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        };
        return text.replace(/[&<>"']/g, (char) => map[char]);
    },

    getTheme(isDarkMode = false) {
        return isDarkMode ? themes.dark : themes.light;
    },

    highlight(code, language) {
        const lang = this.getLanguage(language);
        return { code, language: lang };
    },

    getLineCount(code) {
        return code.split('\n').length;
    },

    getCharacterCount(code) {
        return code.length;
    },

    getWordCount(code) {
        return code.split(/\s+/).filter((word) => word.length > 0).length;
    },

    getCodeMetrics(code) {
        return {
            lines: this.getLineCount(code),
            characters: this.getCharacterCount(code),
            words: this.getWordCount(code),
            nonEmptyLines: code.split('\n').filter((line) => line.trim().length > 0).length,
        };
    },

    isSupported(language) {
        return languageMap.hasOwnProperty(language);
    },

    getSupportedLanguages() {
        return Object.keys(languageMap);
    },

    getLanguagesByCategory(category) {
        const categoryMap = {
            web: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'PHP'],
            mobile: ['Swift', 'Kotlin', 'Dart'],
            backend: ['Python', 'Java', 'Go', 'Node.js'],
            database: ['SQL'],
            markup: ['HTML', 'XML', 'JSON', 'YAML'],
        };
        return categoryMap[category] || [];
    },

    formatCode(code, language) {
        let formatted = code;

        if (language === 'JSON') {
            try {
                formatted = JSON.stringify(JSON.parse(code), null, 2);
            } catch (e) {
                return code;
            }
        }

        if (['HTML', 'XML'].includes(language)) {
            formatted = code.replace(/></g, '>\n<');
        }

        if (language === 'JavaScript' || language === 'TypeScript') {
            formatted = code.replace(/;/g, ';\n');
        }

        return formatted;
    },

    minifyCode(code, language) {
        if (language === 'JSON') {
            try {
                return JSON.stringify(JSON.parse(code));
            } catch (e) {
                return code;
            }
        }

        let minified = code.replace(/\/\/.*$/gm, '');
        minified = minified.replace(/\/\*[\s\S]*?\*\//g, '');
        minified = minified.replace(/\n/g, ' ');
        minified = minified.replace(/\s+/g, ' ');

        return minified.trim();
    },

    getLineHighlight(lineNumber, code) {
        const lines = code.split('\n');
        if (lineNumber <= 0 || lineNumber > lines.length) return null;
        return lines[lineNumber - 1];
    },

    searchInCode(code, searchTerm) {
        const lines = code.split('\n');
        const results = [];

        lines.forEach((line, lineNum) => {
            const regex = new RegExp(searchTerm, 'gi');
            let match;

            while ((match = regex.exec(line)) !== null) {
                results.push({
                    line: lineNum + 1,
                    column: match.index,
                    text: match[0],
                });
            }
        });

        return results;
    },

    replaceInCode(code, searchTerm, replacement, isRegex = false) {
        try {
            if (isRegex) {
                return code.replace(new RegExp(searchTerm, 'g'), replacement);
            } else {
                return code.replace(new RegExp(searchTerm, 'g'), replacement);
            }
        } catch (error) {
            return code;
        }
    },

    beautifyCode(code, language) {
        return this.formatCode(code, language);
    },

    uglifyCode(code, language) {
        return this.minifyCode(code, language);
    },
};