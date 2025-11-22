export const formatJSON = (code) => {
    try {
        const parsed = JSON.parse(code);
        return JSON.stringify(parsed, null, 2);
    } catch (error) {
        return code;
    }
};

export const formatXML = (code) => {
    let formatted = '';
    let indent = 0;
    const lines = code.split(/>\s*</);

    lines.forEach((line, i) => {
        if (i > 0) formatted += '>\n';

        if (line.startsWith('?')) {
            formatted += '?' + line;
        } else if (line.startsWith('!')) {
            formatted += '!' + line;
        } else if (line.startsWith('/')) {
            indent = Math.max(0, indent - 1);
            formatted += '  '.repeat(indent) + '</' + line;
        } else {
            formatted += '  '.repeat(indent) + '<' + line;
            if (!line.endsWith('/') && !line.startsWith('!') && !line.startsWith('?')) {
                indent++;
            }
        }
    });

    formatted += '>';
    return formatted;
};

export const formatHTML = (code) => {
    let formatted = '';
    let indent = 0;
    const tags = code.match(/<[^>]+>/g) || [];
    const textNodes = code.split(/<[^>]+>/);

    tags.forEach((tag, i) => {
        const text = textNodes[i];
        const trimmedText = text?.trim();

        if (trimmedText && trimmedText !== '') {
            formatted += '  '.repeat(indent) + trimmedText + '\n';
        }

        if (tag.startsWith('</')) {
            indent = Math.max(0, indent - 1);
            formatted += '  '.repeat(indent) + tag + '\n';
        } else if (tag.endsWith('/>')) {
            formatted += '  '.repeat(indent) + tag + '\n';
        } else {
            formatted += '  '.repeat(indent) + tag + '\n';
            indent++;
        }
    });

    const text = textNodes[textNodes.length - 1];
    if (text?.trim()) {
        formatted += '  '.repeat(indent) + text.trim() + '\n';
    }

    return formatted.trim();
};

export const formatJavaScript = (code) => {
    let formatted = code;

    formatted = formatted.replace(/;\s*\n/g, ';\n');
    formatted = formatted.replace(/{\s*\n\s*/g, ' {\n  ');
    formatted = formatted.replace(/}\s*\n/g, '\n}\n');

    const lines = formatted.split('\n');
    let indentLevel = 0;
    formatted = lines
        .map((line) => {
            const trimmed = line.trim();

            if (trimmed.startsWith('}')) {
                indentLevel = Math.max(0, indentLevel - 1);
            }

            const indented = '  '.repeat(indentLevel) + trimmed;

            if (trimmed.endsWith('{')) {
                indentLevel++;
            }

            return indented;
        })
        .join('\n');

    return formatted;
};

export const formatPython = (code) => {
    let formatted = '';
    let baseIndent = 0;
    const lines = code.split('\n');

    lines.forEach((line) => {
        const trimmed = line.trim();
        if (!trimmed) return;

        if (trimmed.endsWith(':')) {
            formatted += '  '.repeat(baseIndent) + trimmed + '\n';
            baseIndent++;
        } else if (
            trimmed.startsWith('else:') ||
            trimmed.startsWith('elif') ||
            trimmed.startsWith('except') ||
            trimmed.startsWith('finally:')
        ) {
            baseIndent = Math.max(0, baseIndent - 1);
            formatted += '  '.repeat(baseIndent) + trimmed + '\n';
            if (trimmed.endsWith(':')) {
                baseIndent++;
            }
        } else {
            formatted += '  '.repeat(baseIndent) + trimmed + '\n';
        }
    });

    return formatted.trim();
};

export const formatSQL = (code) => {
    const keywords = [
        'SELECT',
        'FROM',
        'WHERE',
        'JOIN',
        'LEFT JOIN',
        'INNER JOIN',
        'GROUP BY',
        'ORDER BY',
        'LIMIT',
        'INSERT',
        'UPDATE',
        'DELETE',
        'CREATE',
        'ALTER',
        'DROP',
    ];

    let formatted = code;

    keywords.forEach((keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        formatted = formatted.replace(regex, `\n${keyword}`);
    });

    return formatted
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line)
        .join('\n');
};

export const formatCSS = (code) => {
    let formatted = code;

    formatted = formatted.replace(/{/g, ' {\n  ');
    formatted = formatted.replace(/;/g, ';\n  ');
    formatted = formatted.replace(/}/g, '\n}\n');
    formatted = formatted.replace(/,/g, ',\n  ');

    return formatted.replace(/\n\s*\n/g, '\n').trim();
};

export const minifyCode = (code, language) => {
    let minified = code;

    minified = minified.replace(/\/\/.*$/gm, '');
    minified = minified.replace(/\/\*[\s\S]*?\*\//g, '');
    minified = minified.replace(/\n\r?\n/g, '\n');
    minified = minified.replace(/\s+/g, ' ');

    return minified.trim();
};

export const beautifyCode = (code, language) => {
    switch (language) {
        case 'JSON':
            return formatJSON(code);
        case 'XML':
            return formatXML(code);
        case 'HTML':
            return formatHTML(code);
        case 'JavaScript':
        case 'TypeScript':
            return formatJavaScript(code);
        case 'Python':
            return formatPython(code);
        case 'SQL':
            return formatSQL(code);
        case 'CSS':
            return formatCSS(code);
        default:
            return code;
    }
};

export const normalizeLineEndings = (code) => {
    return code.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
};

export const removeTrailingWhitespace = (code) => {
    return code
        .split('\n')
        .map((line) => line.replace(/\s+$/, ''))
        .join('\n');
};

export const ensureFinalNewline = (code) => {
    if (!code.endsWith('\n')) {
        return code + '\n';
    }
    return code;
};

export const insertTab = (code, position, tabSize = 4) => {
    const before = code.substring(0, position);
    const after = code.substring(position);
    return before + ' '.repeat(tabSize) + after;
};

export const indentCode = (code, spaces = 2) => {
    const indent = ' '.repeat(spaces);
    return code
        .split('\n')
        .map((line) => (line ? indent + line : line))
        .join('\n');
};

export const dedentCode = (code, spaces = 2) => {
    const pattern = new RegExp(`^[ ]{1,${spaces}}`, 'gm');
    return code.replace(pattern, '');
};

export const toggleCommentLines = (code, language) => {
    let commentChar = '//';

    if (language === 'Python') commentChar = '#';
    if (language === 'HTML' || language === 'XML') commentChar = '<!--';

    return code
        .split('\n')
        .map((line) => {
            const trimmed = line.trim();
            if (trimmed.startsWith(commentChar)) {
                return line.replace(commentChar, '').trim();
            }
            return commentChar + ' ' + line;
        })
        .join('\n');
};

export const sortLines = (code) => {
    return code.split('\n').sort().join('\n');
};

export const reverseLines = (code) => {
    return code.split('\n').reverse().join('\n');
};

export const removeDuplicateLines = (code) => {
    const lines = code.split('\n');
    return [...new Set(lines)].join('\n');
};

export const removeEmptyLines = (code) => {
    return code
        .split('\n')
        .filter((line) => line.trim() !== '')
        .join('\n');
};

export const convertTabsToSpaces = (code, spaceCount = 2) => {
    return code.replace(/\t/g, ' '.repeat(spaceCount));
};

export const convertSpacesToTabs = (code, spaceCount = 2) => {
    const regex = new RegExp(' {' + spaceCount + '}', 'g');
    return code.replace(regex, '\t');
};

export const wrapText = (code, lineLength = 80) => {
    const lines = code.split('\n');
    return lines
        .map((line) => {
            if (line.length <= lineLength) return line;
            const wrapped = [];
            let current = '';

            line.split(' ').forEach((word) => {
                if ((current + word).length > lineLength) {
                    if (current) wrapped.push(current);
                    current = word;
                } else {
                    current += (current ? ' ' : '') + word;
                }
            });

            if (current) wrapped.push(current);
            return wrapped.join('\n');
        })
        .join('\n');
};