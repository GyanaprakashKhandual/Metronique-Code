export const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

export const throttle = (func, limit) => {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

export const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const formatTime = (ms) => {
    if (ms < 1000) return `${Math.round(ms)}ms`;
    return `${(ms / 1000).toFixed(2)}s`;
};

export const truncateString = (str, length, suffix = '...') => {
    if (str.length <= length) return str;
    return str.slice(0, length) + suffix;
};

export const capitalizeFirst = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};

export const camelToKebab = (str) => {
    return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
};

export const kebabToCamel = (str) => {
    return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
};

export const deepClone = (obj) => {
    return JSON.parse(JSON.stringify(obj));
};

export const mergeObjects = (...objects) => {
    return Object.assign({}, ...objects);
};

export const groupBy = (array, key) => {
    return array.reduce((acc, obj) => {
        const group = obj[key];
        if (!acc[group]) acc[group] = [];
        acc[group].push(obj);
        return acc;
    }, {});
};

export const sortBy = (array, key, order = 'asc') => {
    return [...array].sort((a, b) => {
        if (order === 'desc') {
            return a[key] > b[key] ? -1 : 1;
        }
        return a[key] > b[key] ? 1 : -1;
    });
};

export const unique = (array, key) => {
    return [...new Map(array.map((item) => [item[key], item])).values()];
};

export const flatten = (array) => {
    return array.reduce((acc, val) => acc.concat(val), []);
};

export const chunk = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
};

export const delay = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

export const retryAsync = async (fn, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === retries - 1) throw error;
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
};

export const memoize = (fn) => {
    const cache = {};
    return (...args) => {
        const key = JSON.stringify(args);
        if (key in cache) return cache[key];
        const result = fn(...args);
        cache[key] = result;
        return result;
    };
};

export const compose = (...fns) => {
    return (value) => fns.reduceRight((acc, fn) => fn(acc), value);
};

export const pipe = (...fns) => {
    return (value) => fns.reduce((acc, fn) => fn(acc), value);
};

export const curry = (fn) => {
    const arity = fn.length;
    const curried = (...args) => {
        if (args.length >= arity) {
            return fn(...args);
        }
        return (...moreArgs) => curried(...args, ...moreArgs);
    };
    return curried;
};

export const once = (fn) => {
    let called = false;
    let result;
    return (...args) => {
        if (!called) {
            called = true;
            result = fn(...args);
        }
        return result;
    };
};

export const throttleLeading = (fn, limit) => {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            fn.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

export const debounceLeading = (fn, delay) => {
    let timeoutId;
    let invokedLeading = false;

    return function (...args) {
        if (!invokedLeading) {
            fn.apply(this, args);
            invokedLeading = true;
        }

        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            invokedLeading = false;
        }, delay);
    };
};

export const getValueByPath = (obj, path) => {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

export const setValueByPath = (obj, path, value) => {
    const keys = path.split('.');
    const lastKey = keys.pop();
    const target = keys.reduce((acc, key) => (acc[key] = acc[key] || {}), obj);
    target[lastKey] = value;
    return obj;
};

export const omit = (obj, keys) => {
    const result = { ...obj };
    keys.forEach((key) => delete result[key]);
    return result;
};

export const pick = (obj, keys) => {
    const result = {};
    keys.forEach((key) => {
        if (key in obj) result[key] = obj[key];
    });
    return result;
};

export const invert = (obj) => {
    const result = {};
    Object.entries(obj).forEach(([key, value]) => {
        result[value] = key;
    });
    return result;
};

export const isDefined = (value) => {
    return value !== undefined && value !== null;
};

export const isEmpty = (value) => {
    if (Array.isArray(value) || typeof value === 'string') {
        return value.length === 0;
    }
    if (typeof value === 'object') {
        return Object.keys(value).length === 0;
    }
    return !value;
};

export const isEqual = (a, b) => {
    return JSON.stringify(a) === JSON.stringify(b);
};

export const randomId = () => {
    return Math.random().toString(36).substr(2, 9);
};

export const clamp = (value, min, max) => {
    return Math.max(min, Math.min(max, value));
};

export const lerp = (a, b, t) => {
    return a + (b - a) * t;
};

export const range = (start, end, step = 1) => {
    const result = [];
    for (let i = start; i < end; i += step) {
        result.push(i);
    }
    return result;
};