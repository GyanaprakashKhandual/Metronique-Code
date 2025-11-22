export const formatDate = (date, format = 'MM/DD/YYYY') => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');

    const formats = {
        'MM/DD/YYYY': `${month}/${day}/${year}`,
        'DD/MM/YYYY': `${day}/${month}/${year}`,
        'YYYY-MM-DD': `${year}-${month}-${day}`,
        'MM/DD/YYYY HH:MM': `${month}/${day}/${year} ${hours}:${minutes}`,
        'DD/MM/YYYY HH:MM:SS': `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`,
        'YYYY-MM-DD HH:MM:SS': `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
    };

    return formats[format] || formats['MM/DD/YYYY'];
};

export const formatTime = (ms) => {
    if (ms < 1000) return `${Math.round(ms)}ms`;
    if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
    return `${Math.floor(ms / 60000)}m ${((ms % 60000) / 1000).toFixed(0)}s`;
};

export const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const formatNumber = (number, decimals = 2) => {
    return Number(number).toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
};

export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
    }).format(amount);
};

export const formatPercentage = (value, decimals = 2) => {
    return formatNumber(value * 100, decimals) + '%';
};

export const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const parts = [];
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (secs > 0) parts.push(`${secs}s`);

    return parts.join(' ') || '0s';
};

export const formatFileSize = (bytes) => {
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
};

export const formatJSON = (obj, indent = 2) => {
    return JSON.stringify(obj, null, indent);
};

export const formatCSV = (data) => {
    if (!Array.isArray(data) || data.length === 0) return '';

    const headers = Object.keys(data[0]);
    const rows = data.map((row) =>
        headers.map((header) => `"${row[header]}"`).join(',')
    );

    return [headers.join(','), ...rows].join('\n');
};

export const formatList = (items, format = 'bullet') => {
    if (format === 'bullet') {
        return items.map((item) => `• ${item}`).join('\n');
    } else if (format === 'number') {
        return items.map((item, i) => `${i + 1}. ${item}`).join('\n');
    }
    return items.join(', ');
};

export const formatTitle = (text) => {
    return text
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
};

export const formatSlug = (text) => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

export const formatCamelCase = (text) => {
    return text
        .replace(/\s+/g, ' ')
        .trim()
        .split(' ')
        .map((word, i) => {
            if (i === 0) return word.toLowerCase();
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
};

export const formatPascalCase = (text) => {
    return text
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join('');
};

export const formatSnakeCase = (text) => {
    return text
        .replace(/\s+/g, '_')
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .toLowerCase();
};

export const formatKebabCase = (text) => {
    return text
        .replace(/\s+/g, '-')
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .toLowerCase();
};

export const formatPhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
};

export const formatZipCode = (zip) => {
    const cleaned = zip.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{5})(\d{4})$/);
    if (match) {
        return `${match[1]}-${match[2]}`;
    }
    return zip;
};

export const formatURL = (url) => {
    try {
        const urlObj = new URL(url);
        return urlObj.href;
    } catch {
        return `https://${url}`;
    }
};

export const formatHTMLEntities = (text) => {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
};

export const formatHTMLUnescape = (text) => {
    const map = {
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&#039;': "'",
    };
    return text.replace(/&[a-z]+;/g, (entity) => map[entity] || entity);
};

export const formatSentence = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const formatParagraph = (text, lineLength = 80) => {
    const words = text.split(/\s+/);
    const lines = [];
    let currentLine = '';

    words.forEach((word) => {
        if ((currentLine + word).length > lineLength) {
            if (currentLine) lines.push(currentLine.trim());
            currentLine = word;
        } else {
            currentLine += (currentLine ? ' ' : '') + word;
        }
    });

    if (currentLine) lines.push(currentLine.trim());
    return lines.join('\n');
};

export const formatOrdinal = (number) => {
    const suffixes = ['th', 'st', 'nd', 'rd'];
    const v = number % 100;
    return number + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
};

export const formatRelativeTime = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;

    return formatDate(date);
};

export const formatVersion = (version) => {
    const parts = version.split('.');
    return `v${parts[0]}.${parts[1] || '0'}.${parts[2] || '0'}`;
};

export const formatMetaDescription = (text, length = 160) => {
    if (text.length <= length) return text;
    return text.substring(0, length - 3) + '...';
};

export const formatCodeBlock = (code, language = 'javascript') => {
    return `\`\`\`${language}\n${code}\n\`\`\``;
};

export const formatMarkdown = (text) => {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br/>');
};