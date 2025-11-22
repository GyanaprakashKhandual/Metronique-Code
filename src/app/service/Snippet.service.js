const defaultSnippets = {
    JavaScript: [
        {
            name: 'Console Log',
            code: 'console.log("${1:message}");',
            description: 'Log message to console',
            category: 'Utilities',
        },
        {
            name: 'Arrow Function',
            code: '(${1:params}) => {\n  ${2}\n}',
            description: 'Arrow function syntax',
            category: 'Functions',
        },
        {
            name: 'Try Catch',
            code: 'try {\n  ${1}\n} catch (error) {\n  ${2}\n}',
            description: 'Error handling',
            category: 'Error Handling',
        },
        {
            name: 'Async Function',
            code: 'async function ${1:name}() {\n  ${2}\n}',
            description: 'Asynchronous function',
            category: 'Async',
        },
        {
            name: 'Promise',
            code: 'new Promise((resolve, reject) => {\n  ${1}\n})',
            description: 'Promise creation',
            category: 'Async',
        },
        {
            name: 'Array Map',
            code: '${1:array}.map(${2:item} => ${3})',
            description: 'Array map function',
            category: 'Arrays',
        },
        {
            name: 'Array Filter',
            code: '${1:array}.filter(${2:item} => ${3})',
            description: 'Array filter function',
            category: 'Arrays',
        },
        {
            name: 'Object Destructuring',
            code: 'const { ${1:key} } = ${2:object};',
            description: 'Destructure object properties',
            category: 'Objects',
        },
    ],
    Python: [
        {
            name: 'Print Statement',
            code: 'print("${1:message}")',
            description: 'Print to console',
            category: 'I/O',
        },
        {
            name: 'Function Definition',
            code: 'def ${1:function_name}(${2:params}):\n    ${3}',
            description: 'Function definition',
            category: 'Functions',
        },
        {
            name: 'For Loop',
            code: 'for ${1:item} in ${2:iterable}:\n    ${3}',
            description: 'For loop',
            category: 'Loops',
        },
        {
            name: 'If Statement',
            code: 'if ${1:condition}:\n    ${2}\nelse:\n    ${3}',
            description: 'If-else statement',
            category: 'Control Flow',
        },
        {
            name: 'Try Except',
            code: 'try:\n    ${1}\nexcept ${2:Exception}:\n    ${3}',
            description: 'Exception handling',
            category: 'Error Handling',
        },
        {
            name: 'List Comprehension',
            code: '[${1:x} for ${2:x} in ${3:list}]',
            description: 'List comprehension',
            category: 'Lists',
        },
        {
            name: 'Class Definition',
            code: 'class ${1:ClassName}:\n    def __init__(self, ${2:params}):\n        ${3}',
            description: 'Class definition',
            category: 'OOP',
        },
        {
            name: 'File Operations',
            code: 'with open("${1:filename}", "${2:r}") as ${3:f}:\n    ${4}',
            description: 'File handling',
            category: 'I/O',
        },
    ],
    Java: [
        {
            name: 'Print Statement',
            code: 'System.out.println("${1:message}");',
            description: 'Print to console',
            category: 'I/O',
        },
        {
            name: 'Class Definition',
            code: 'public class ${1:ClassName} {\n    ${2}\n}',
            description: 'Class definition',
            category: 'OOP',
        },
        {
            name: 'Main Method',
            code: 'public static void main(String[] args) {\n    ${1}\n}',
            description: 'Main method',
            category: 'Methods',
        },
        {
            name: 'For Loop',
            code: 'for (int i = 0; i < ${1:length}; i++) {\n    ${2}\n}',
            description: 'For loop',
            category: 'Loops',
        },
        {
            name: 'If Statement',
            code: 'if (${1:condition}) {\n    ${2}\n}',
            description: 'If statement',
            category: 'Control Flow',
        },
        {
            name: 'Try Catch',
            code: 'try {\n    ${1}\n} catch (${2:Exception} e) {\n    ${3}\n}',
            description: 'Exception handling',
            category: 'Error Handling',
        },
        {
            name: 'Method Definition',
            code: 'public ${1:returnType} ${2:methodName}(${3:params}) {\n    ${4}\n}',
            description: 'Method definition',
            category: 'Methods',
        },
    ],
    TypeScript: [
        {
            name: 'Interface',
            code: 'interface ${1:Name} {\n    ${2:property}: ${3:type};\n}',
            description: 'Interface definition',
            category: 'Types',
        },
        {
            name: 'Type Definition',
            code: 'type ${1:Name} = ${2:type};',
            description: 'Type alias',
            category: 'Types',
        },
        {
            name: 'Function with Types',
            code: 'function ${1:name}(${2:param}: ${3:type}): ${4:returnType} {\n    ${5}\n}',
            description: 'Typed function',
            category: 'Functions',
        },
        {
            name: 'Class with Types',
            code: 'class ${1:Name} {\n    private ${2:property}: ${3:type};\n    constructor(${4:params}) {\n        ${5}\n    }\n}',
            description: 'Typed class',
            category: 'OOP',
        },
        {
            name: 'Generic Function',
            code: 'function ${1:name}<${2:T}>(${3:param}: ${4:T}): ${5:T} {\n    ${6}\n}',
            description: 'Generic function',
            category: 'Generics',
        },
    ],
    Go: [
        {
            name: 'Main Package',
            code: 'package main\n\nimport "fmt"\n\nfunc main() {\n    ${1}\n}',
            description: 'Basic Go program',
            category: 'Basics',
        },
        {
            name: 'Print',
            code: 'fmt.Println("${1:message}")',
            description: 'Print to console',
            category: 'I/O',
        },
        {
            name: 'Function',
            code: 'func ${1:name}(${2:params}) ${3:returnType} {\n    ${4}\n}',
            description: 'Function definition',
            category: 'Functions',
        },
        {
            name: 'Struct',
            code: 'type ${1:Name} struct {\n    ${2:Field} ${3:Type}\n}',
            description: 'Struct definition',
            category: 'Types',
        },
    ],
    HTML: [
        {
            name: 'HTML Boilerplate',
            code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <title>${1:Title}</title>\n</head>\n<body>\n    ${2}\n</body>\n</html>',
            description: 'HTML5 boilerplate',
            category: 'Structure',
        },
        {
            name: 'Div Container',
            code: '<div class="${1:class}">\n    ${2}\n</div>',
            description: 'Div container',
            category: 'Elements',
        },
        {
            name: 'Form',
            code: '<form action="${1:action}" method="${2:post}">\n    ${3}\n    <input type="submit" value="Submit">\n</form>',
            description: 'Form element',
            category: 'Forms',
        },
    ],
    CSS: [
        {
            name: 'Class Selector',
            code: '.${1:className} {\n    ${2}\n}',
            description: 'Class selector',
            category: 'Selectors',
        },
        {
            name: 'Flexbox Container',
            code: '.${1:container} {\n    display: flex;\n    justify-content: ${2:center};\n    align-items: ${3:center};\n}',
            description: 'Flexbox setup',
            category: 'Layout',
        },
        {
            name: 'Grid Container',
            code: '.${1:container} {\n    display: grid;\n    grid-template-columns: ${2:repeat(3, 1fr)};\n    gap: ${3:1rem};\n}',
            description: 'CSS Grid setup',
            category: 'Layout',
        },
    ],
};

export const snippetService = {
    getDefaultSnippets(language) {
        return defaultSnippets[language] || [];
    },

    createSnippet(name, code, description, language, category) {
        return {
            id: Date.now(),
            name,
            code,
            description,
            language,
            category,
            createdAt: new Date().toISOString(),
        };
    },

    insertSnippet(snippet, position = 0) {
        return `${snippet.code}`;
    },

    expandSnippet(snippet, variables = {}) {
        let expanded = snippet.code;

        Object.entries(variables).forEach(([key, value]) => {
            const regex = new RegExp(`\\$\\{${key}\\}`, 'g');
            expanded = expanded.replace(regex, value);
        });

        expanded = expanded.replace(/\$\{\d+:([^}]*)\}/g, '$1');

        return expanded;
    },

    searchSnippets(snippets, query) {
        const lowerQuery = query.toLowerCase();
        return snippets.filter(
            (snippet) =>
                snippet.name.toLowerCase().includes(lowerQuery) ||
                snippet.description.toLowerCase().includes(lowerQuery) ||
                snippet.category.toLowerCase().includes(lowerQuery)
        );
    },

    getSnippetsByLanguage(language) {
        return this.getDefaultSnippets(language);
    },

    getSnippetsByCategory(snippets, category) {
        return snippets.filter((snippet) => snippet.category === category);
    },

    getAllCategories(snippets) {
        return [...new Set(snippets.map((snippet) => snippet.category))];
    },

    getSimilarSnippets(snippet, snippets, limit = 5) {
        return snippets
            .filter(
                (s) =>
                    s.category === snippet.category && s.id !== snippet.id
            )
            .slice(0, limit);
    },

    validateSnippet(snippet) {
        const errors = [];

        if (!snippet.name || snippet.name.trim() === '') {
            errors.push('Snippet name is required');
        }

        if (!snippet.code || snippet.code.trim() === '') {
            errors.push('Snippet code is required');
        }

        if (!snippet.language || snippet.language.trim() === '') {
            errors.push('Language is required');
        }

        if (!snippet.category || snippet.category.trim() === '') {
            errors.push('Category is required');
        }

        return {
            isValid: errors.length === 0,
            errors,
        };
    },

    exportSnippets(snippets) {
        const json = JSON.stringify(snippets, null, 2);
        const element = document.createElement('a');
        element.setAttribute(
            'href',
            'data:text/plain;charset=utf-8,' + encodeURIComponent(json)
        );
        element.setAttribute('download', `snippets-${Date.now()}.json`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    },

    importSnippets(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const snippets = JSON.parse(e.target.result);
                    resolve(snippets);
                } catch (error) {
                    reject(new Error('Invalid snippet file'));
                }
            };

            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };

            reader.readAsText(file);
        });
    },

    getSnippetStats(snippets) {
        const languages = [...new Set(snippets.map((s) => s.language))];
        const categories = [...new Set(snippets.map((s) => s.category))];

        return {
            totalSnippets: snippets.length,
            uniqueLanguages: languages.length,
            languages,
            uniqueCategories: categories.length,
            categories,
        };
    },

    duplicateSnippet(snippet) {
        return {
            ...snippet,
            id: Date.now(),
            name: `${snippet.name} (Copy)`,
            createdAt: new Date().toISOString(),
        };
    },

    sortSnippets(snippets, sortBy = 'name') {
        const sorted = [...snippets];

        switch (sortBy) {
            case 'name':
                return sorted.sort((a, b) => a.name.localeCompare(b.name));
            case 'language':
                return sorted.sort((a, b) => a.language.localeCompare(b.language));
            case 'category':
                return sorted.sort((a, b) => a.category.localeCompare(b.category));
            case 'date':
                return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            default:
                return sorted;
        }
    },
};