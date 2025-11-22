export const validateCode = (code) => {
    const errors = [];

    if (!code || code.trim() === '') {
        errors.push('Code cannot be empty');
    }

    if (code.length > 100000) {
        errors.push('Code exceeds maximum length of 100000 characters');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validateJavaScriptCode = (code) => {
    const errors = [];

    const openBraces = (code.match(/{/g) || []).length;
    const closeBraces = (code.match(/}/g) || []).length;
    if (openBraces !== closeBraces) {
        errors.push('Mismatched braces: { }');
    }

    const openParens = (code.match(/\(/g) || []).length;
    const closeParens = (code.match(/\)/g) || []).length;
    if (openParens !== closeParens) {
        errors.push('Mismatched parentheses: ( )');
    }

    const openSquare = (code.match(/\[/g) || []).length;
    const closeSquare = (code.match(/\]/g) || []).length;
    if (openSquare !== closeSquare) {
        errors.push('Mismatched brackets: [ ]');
    }

    if (code.includes('==') && !code.includes('===')) {
        errors.push('Warning: Use === instead of ==');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validatePythonCode = (code) => {
    const errors = [];
    const lines = code.split('\n');

    lines.forEach((line, index) => {
        const indent = line.match(/^[ ]*/)[0].length;
        if (line.trim() && indent % 2 !== 0 && indent % 4 !== 0) {
            errors.push(`Line ${index + 1}: Inconsistent indentation`);
        }
    });

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validateJSONCode = (code) => {
    const errors = [];

    try {
        JSON.parse(code);
    } catch (error) {
        errors.push(`JSON Error: ${error.message}`);
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validateXMLCode = (code) => {
    const errors = [];

    const tagRegex = /<([a-z]+)([^>]*)>[\s\S]*?<\/\1>/gi;
    const selfClosingRegex = /<([a-z]+)([^>]*)\s\/>/gi;

    const openTags = (code.match(/<[^/>]+>/g) || []).filter(
        (tag) => !tag.endsWith('/>') && !tag.startsWith('</')
    ).length;

    const closeTags = (code.match(/<\/[^>]+>/g) || []).length;

    if (openTags !== closeTags) {
        errors.push('Mismatched XML tags');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validateHTMLCode = (code) => {
    const errors = [];

    const openTags = (code.match(/<[^/>]+>/g) || []).filter(
        (tag) => !tag.endsWith('/>') && !tag.startsWith('</')
    ).length;

    const closeTags = (code.match(/<\/[^>]+>/g) || []).length;

    if (openTags !== closeTags) {
        errors.push('Mismatched HTML tags');
    }

    if (!code.includes('<!DOCTYPE')) {
        errors.push('Missing DOCTYPE declaration');
    }

    return {
        isValid: errors.length === 0,
        errors,
    };
};

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

export const validateURL = (url) => {
    const regex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return regex.test(url);
};

export const validateHexColor = (color) => {
    const regex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return regex.test(color);
};

export const validateVariableName = (name) => {
    const regex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
    return regex.test(name);
};

export const validateFunctionName = (name) => {
    const regex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
    return regex.test(name);
};

export const validateNumber = (value) => {
    return !isNaN(parseFloat(value)) && isFinite(value);
};

export const validateInteger = (value) => {
    return /^-?\d+$/.test(value);
};

export const validatePositiveNumber = (value) => {
    return parseFloat(value) > 0;
};

export const validateFileExtension = (filename, validExtensions) => {
    const extension = filename.split('.').pop().toLowerCase();
    return validExtensions.includes(extension);
};

export const validateFileSize = (fileSize, maxSizeMB) => {
    return fileSize <= maxSizeMB * 1024 * 1024;
};

export const validateLanguage = (language, supportedLanguages) => {
    return supportedLanguages.includes(language);
};

export const validateCodeLength = (code, minLength, maxLength) => {
    const length = code.trim().length;
    return length >= minLength && length <= maxLength;
};

export const validateComment = (comment, language) => {
    const minLength = 1;
    const maxLength = 500;

    if (comment.length < minLength || comment.length > maxLength) {
        return false;
    }

    return true;
};

export const validateSnippet = (snippet) => {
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
};

export const validateCodeStyle = (code, language) => {
    const warnings = [];

    if (code.includes('var ') && (language === 'JavaScript' || language === 'TypeScript')) {
        warnings.push('Use "const" or "let" instead of "var"');
    }

    if (code.includes('==') && (language === 'JavaScript' || language === 'TypeScript')) {
        warnings.push('Use "===" instead of "=="');
    }

    if (code.includes('console.log') && language === 'JavaScript') {
        warnings.push('Remove console.log statements from production');
    }

    if (code.length > 1000 && code.split('\n').length < 50) {
        warnings.push('Consider breaking long lines');
    }

    return {
        hasWarnings: warnings.length > 0,
        warnings,
    };
};

export const validateSyntax = (code, language) => {
    switch (language) {
        case 'JavaScript':
        case 'TypeScript':
            return validateJavaScriptCode(code);
        case 'Python':
            return validatePythonCode(code);
        case 'JSON':
            return validateJSONCode(code);
        case 'XML':
            return validateXMLCode(code);
        case 'HTML':
            return validateHTMLCode(code);
        default:
            return validateCode(code);
    }
};

export const validateInput = (input, type, options = {}) => {
    switch (type) {
        case 'email':
            return validateEmail(input);
        case 'url':
            return validateURL(input);
        case 'hex-color':
            return validateHexColor(input);
        case 'variable-name':
            return validateVariableName(input);
        case 'function-name':
            return validateFunctionName(input);
        case 'number':
            return validateNumber(input);
        case 'integer':
            return validateInteger(input);
        case 'positive-number':
            return validatePositiveNumber(input);
        default:
            return true;
    }
};