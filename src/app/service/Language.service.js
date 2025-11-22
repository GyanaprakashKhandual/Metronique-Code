const LANGUAGES = [
    { id: 1, name: 'JavaScript', icon: '⚡', category: 'Web', version: 'ES2024' },
    { id: 2, name: 'Python', icon: '🐍', category: 'General', version: '3.12' },
    { id: 3, name: 'Java', icon: '☕', category: 'Enterprise', version: '21' },
    { id: 4, name: 'TypeScript', icon: '📘', category: 'Web', version: '5.3' },
    { id: 5, name: 'Go', icon: '🔵', category: 'Systems', version: '1.21' },
    { id: 6, name: 'Rust', icon: '🦀', category: 'Systems', version: '1.73' },
    { id: 7, name: 'C', icon: '📋', category: 'Systems', version: 'C23' },
    { id: 8, name: 'C++', icon: '➕', category: 'Systems', version: '23' },
    { id: 9, name: 'C#', icon: '#️⃣', category: 'Enterprise', version: '12' },
    { id: 10, name: 'PHP', icon: '🐘', category: 'Web', version: '8.3' },
    { id: 11, name: 'Ruby', icon: '💎', category: 'Web', version: '3.3' },
    { id: 12, name: 'Swift', icon: '🍎', category: 'Mobile', version: '5.9' },
    { id: 13, name: 'Kotlin', icon: '🔷', category: 'Mobile', version: '1.9' },
    { id: 14, name: 'Dart', icon: '🎯', category: 'Mobile', version: '3.2' },
    { id: 15, name: 'R', icon: '📊', category: 'Data Science', version: '4.3' },
    { id: 16, name: 'MATLAB', icon: '🔬', category: 'Data Science', version: 'R2024a' },
    { id: 17, name: 'Scala', icon: '🐉', category: 'JVM', version: '3.3' },
    { id: 18, name: 'Groovy', icon: '🌊', category: 'JVM', version: '4.0' },
    { id: 19, name: 'Perl', icon: '🐪', category: 'General', version: '5.38' },
    { id: 20, name: 'Lua', icon: '🌙', category: 'Scripting', version: '5.4' },
    { id: 21, name: 'Haskell', icon: '📐', category: 'Functional', version: '9.8' },
    { id: 22, name: 'Erlang', icon: '🔗', category: 'Concurrent', version: '26' },
    { id: 23, name: 'Elixir', icon: '💧', category: 'Functional', version: '1.15' },
    { id: 24, name: 'Clojure', icon: '⭐', category: 'Functional', version: '1.11' },
    { id: 25, name: 'F#', icon: '🔶', category: 'Functional', version: '8' },
    { id: 26, name: 'OCaml', icon: '🐫', category: 'Functional', version: '5.1' },
    { id: 27, name: 'Lisp', icon: '🎓', category: 'Functional', version: 'SBCL 2.3' },
    { id: 28, name: 'Scheme', icon: '🎪', category: 'Functional', version: 'R7RS' },
    { id: 29, name: 'Prolog', icon: '🧩', category: 'Logic', version: 'SWI 9' },
    { id: 30, name: 'SQL', icon: '🗄️', category: 'Database', version: 'SQL:2023' },
    { id: 31, name: 'HTML', icon: '🌐', category: 'Markup', version: '5' },
    { id: 32, name: 'CSS', icon: '🎨', category: 'Styling', version: '4' },
    { id: 33, name: 'XML', icon: '📝', category: 'Markup', version: '1.1' },
    { id: 34, name: 'JSON', icon: '📦', category: 'Data', version: 'RFC 8259' },
    { id: 35, name: 'YAML', icon: '📄', category: 'Data', version: '1.2' },
    { id: 36, name: 'TOML', icon: '🗂️', category: 'Data', version: '1.0' },
    { id: 37, name: 'Markdown', icon: '📖', category: 'Markup', version: 'CommonMark' },
    { id: 38, name: 'Shell', icon: '💻', category: 'Scripting', version: 'Bash 5' },
    { id: 39, name: 'PowerShell', icon: '⚙️', category: 'Scripting', version: '7.3' },
    { id: 40, name: 'Batch', icon: '📋', category: 'Scripting', version: 'Windows 11' },
    { id: 41, name: 'Vim Script', icon: '✏️', category: 'Scripting', version: '9' },
    { id: 42, name: 'VB.NET', icon: '🔷', category: 'Enterprise', version: '17' },
    { id: 43, name: 'Delphi', icon: '🎯', category: 'Enterprise', version: '12' },
    { id: 44, name: 'Objective-C', icon: '📱', category: 'Mobile', version: '2.0' },
    { id: 45, name: 'Assembly', icon: '⚙️', category: 'Low-Level', version: 'x86-64' },
    { id: 46, name: 'WebAssembly', icon: '🕸️', category: 'Web', version: '1.0' },
    { id: 47, name: 'Solidity', icon: '⛓️', category: 'Blockchain', version: '0.8.x' },
    { id: 48, name: 'Move', icon: '🚀', category: 'Blockchain', version: '1.0' },
    { id: 49, name: 'Circom', icon: '🔐', category: 'Cryptography', version: '2.1' },
    { id: 50, name: 'GLSL', icon: '🎮', category: 'Graphics', version: '4.6' },
];

export const languageService = {
    getAllLanguages() {
        return LANGUAGES;
    },

    getLanguageById(id) {
        return LANGUAGES.find((lang) => lang.id === id);
    },

    getLanguageByName(name) {
        return LANGUAGES.find((lang) => lang.name === name);
    },

    searchLanguages(query) {
        const lowerQuery = query.toLowerCase();
        return LANGUAGES.filter(
            (lang) =>
                lang.name.toLowerCase().includes(lowerQuery) ||
                lang.category.toLowerCase().includes(lowerQuery)
        );
    },

    getLanguagesByCategory(category) {
        return LANGUAGES.filter((lang) => lang.category === category);
    },

    getAllCategories() {
        return [...new Set(LANGUAGES.map((lang) => lang.category))].sort();
    },

    getPopularLanguages(limit = 10) {
        const popular = ['JavaScript', 'Python', 'Java', 'TypeScript', 'Go', 'Rust', 'C', 'C++', 'C#', 'PHP'];
        return LANGUAGES.filter((lang) => popular.includes(lang.name)).slice(0, limit);
    },

    getLanguagesByTopic(topic) {
        const topics = {
            web: ['JavaScript', 'TypeScript', 'PHP', 'HTML', 'CSS'],
            mobile: ['Swift', 'Kotlin', 'Dart', 'Objective-C'],
            backend: ['Java', 'Python', 'Go', 'Node.js', 'C#'],
            datascience: ['Python', 'R', 'MATLAB'],
            blockchain: ['Solidity', 'Move', 'Circom'],
            systems: ['Rust', 'C', 'C++', 'Go'],
        };
        return LANGUAGES.filter((lang) => topics[topic]?.includes(lang.name));
    },

    getLanguageInfo(languageName) {
        const lang = this.getLanguageByName(languageName);
        if (!lang) return null;

        const info = {
            JavaScript: {
                description: 'Lightweight, interpreted programming language',
                fileExtension: '.js',
                paradigm: 'Multi-paradigm',
                typing: 'Dynamically Typed',
                useCase: 'Web Development, Frontend, Backend',
            },
            Python: {
                description: 'High-level, interpreted language with simple syntax',
                fileExtension: '.py',
                paradigm: 'Multi-paradigm',
                typing: 'Dynamically Typed',
                useCase: 'Data Science, AI/ML, Web, Automation',
            },
            Java: {
                description: 'Object-oriented language with strong type system',
                fileExtension: '.java',
                paradigm: 'Object-Oriented',
                typing: 'Statically Typed',
                useCase: 'Enterprise, Android, Backend',
            },
            TypeScript: {
                description: 'Superset of JavaScript with static typing',
                fileExtension: '.ts',
                paradigm: 'Multi-paradigm',
                typing: 'Statically Typed',
                useCase: 'Web Development, Large Projects',
            },
            Go: {
                description: 'Compiled language designed for concurrent programming',
                fileExtension: '.go',
                paradigm: 'Procedural',
                typing: 'Statically Typed',
                useCase: 'Cloud Computing, Microservices',
            },
            Rust: {
                description: 'Systems programming language with memory safety',
                fileExtension: '.rs',
                paradigm: 'Multi-paradigm',
                typing: 'Statically Typed',
                useCase: 'Systems, Performance-critical',
            },
        };

        return { ...lang, ...info[languageName] };
    },

    getSyntaxHighlighterLanguage(languageName) {
        const mapping = {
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
            HTML: 'html',
            CSS: 'css',
            SQL: 'sql',
            JSON: 'json',
            XML: 'xml',
            YAML: 'yaml',
            Markdown: 'markdown',
        };
        return mapping[languageName] || 'plaintext';
    },

    getLanguageTemplates(languageName) {
        const templates = {
            JavaScript: 'console.log("Hello, World!");',
            Python: 'print("Hello, World!")',
            Java: 'public class Main { public static void main(String[] args) { System.out.println("Hello, World!"); } }',
            TypeScript: 'console.log("Hello, World!");',
            Go: 'package main\nimport "fmt"\nfunc main() { fmt.Println("Hello, World!") }',
            HTML: '<!DOCTYPE html>\n<html>\n<head>\n<title>Page Title</title>\n</head>\n<body>\n<h1>Hello World</h1>\n</body>\n</html>',
            CSS: 'body {\n  margin: 0;\n  padding: 0;\n  background-color: #f0f0f0;\n}',
            SQL: 'SELECT * FROM table_name LIMIT 10;',
        };
        return templates[languageName] || '';
    },

    isCompilable(languageName) {
        const compiledLanguages = ['Java', 'C', 'C++', 'Rust', 'Go', 'C#'];
        return compiledLanguages.includes(languageName);
    },

    isInterpreted(languageName) {
        const interpretedLanguages = ['JavaScript', 'Python', 'PHP', 'Ruby', 'Perl'];
        return interpretedLanguages.includes(languageName);
    },

    getLanguageDifficulty(languageName) {
        const difficulty = {
            JavaScript: 'Easy',
            Python: 'Easy',
            TypeScript: 'Medium',
            Java: 'Medium',
            Go: 'Medium',
            Rust: 'Hard',
            C: 'Hard',
            'C++': 'Hard',
            Assembly: 'Very Hard',
        };
        return difficulty[languageName] || 'Medium';
    },

    compareLanguages(lang1, lang2) {
        const l1 = this.getLanguageByName(lang1);
        const l2 = this.getLanguageByName(lang2);

        return {
            lang1: l1,
            lang2: l2,
            sameCategory: l1?.category === l2?.category,
            similarities: this.findSimilarities(lang1, lang2),
        };
    },

    findSimilarities(lang1, lang2) {
        const similarities = [];
        const l1 = this.getLanguageByName(lang1);
        const l2 = this.getLanguageByName(lang2);

        if (l1?.category === l2?.category) {
            similarities.push('Same category');
        }

        const syntaxSimilarity = {
            JavaScript: ['TypeScript', 'PHP', 'Python'],
            Python: ['Ruby', 'Perl'],
            Java: ['C#', 'Kotlin'],
            'C++': ['Rust', 'Go'],
        };

        if (syntaxSimilarity[lang1]?.includes(lang2)) {
            similarities.push('Similar syntax');
        }

        return similarities;
    },
};