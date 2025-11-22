export class AppError extends Error {
    constructor(message, code = 'ERROR', statusCode = 500) {
        super(message);
        this.name = 'AppError';
        this.code = code;
        this.statusCode = statusCode;
    }
}

export class ValidationError extends AppError {
    constructor(message, errors = []) {
        super(message, 'VALIDATION_ERROR', 400);
        this.name = 'ValidationError';
        this.errors = errors;
    }
}

export class CompilationError extends AppError {
    constructor(message, details = '') {
        super(message, 'COMPILATION_ERROR', 400);
        this.name = 'CompilationError';
        this.details = details;
    }
}

export class RuntimeError extends AppError {
    constructor(message, stackTrace = '') {
        super(message, 'RUNTIME_ERROR', 500);
        this.name = 'RuntimeError';
        this.stackTrace = stackTrace;
    }
}

export class TimeoutError extends AppError {
    constructor(message = 'Execution timed out') {
        super(message, 'TIMEOUT_ERROR', 504);
        this.name = 'TimeoutError';
    }
}

export class StorageError extends AppError {
    constructor(message, operation = '') {
        super(message, 'STORAGE_ERROR', 500);
        this.name = 'StorageError';
        this.operation = operation;
    }
}

export class NetworkError extends AppError {
    constructor(message = 'Network request failed') {
        super(message, 'NETWORK_ERROR', 503);
        this.name = 'NetworkError';
    }
}

export const handleError = (error) => {
    console.error('Error:', error);

    if (error instanceof ValidationError) {
        return {
            type: 'validation',
            message: error.message,
            errors: error.errors,
            statusCode: error.statusCode,
        };
    }

    if (error instanceof CompilationError) {
        return {
            type: 'compilation',
            message: error.message,
            details: error.details,
            statusCode: error.statusCode,
        };
    }

    if (error instanceof RuntimeError) {
        return {
            type: 'runtime',
            message: error.message,
            stackTrace: error.stackTrace,
            statusCode: error.statusCode,
        };
    }

    if (error instanceof TimeoutError) {
        return {
            type: 'timeout',
            message: error.message,
            statusCode: error.statusCode,
        };
    }

    if (error instanceof StorageError) {
        return {
            type: 'storage',
            message: error.message,
            operation: error.operation,
            statusCode: error.statusCode,
        };
    }

    if (error instanceof NetworkError) {
        return {
            type: 'network',
            message: error.message,
            statusCode: error.statusCode,
        };
    }

    return {
        type: 'unknown',
        message: error.message || 'An unknown error occurred',
        statusCode: 500,
    };
};

export const createErrorResponse = (error) => {
    const handled = handleError(error);
    return {
        success: false,
        error: handled.message,
        type: handled.type,
        details: handled.errors || handled.details || handled.stackTrace,
        statusCode: handled.statusCode,
        timestamp: new Date().toISOString(),
    };
};

export const logError = (error, context = {}) => {
    const timestamp = new Date().toISOString();
    const logEntry = {
        timestamp,
        error: error.message,
        type: error.name,
        stack: error.stack,
        context,
    };

    console.error('[ERROR LOG]', logEntry);

    if (typeof window !== 'undefined') {
        localStorage.setItem(
            `error_${timestamp}`,
            JSON.stringify(logEntry)
        );
    }

    return logEntry;
};

export const retryOperation = async (
    operation,
    maxRetries = 3,
    delay = 1000
) => {
    let lastError;

    for (let i = 0; i < maxRetries; i++) {
        try {
            return await operation();
        } catch (error) {
            lastError = error;
            if (i < maxRetries - 1) {
                await new Promise((resolve) => setTimeout(resolve, delay));
            }
        }
    }

    throw lastError;
};

export const handleAsyncError = (fn) => {
    return async (...args) => {
        try {
            return await fn(...args);
        } catch (error) {
            throw handleError(error);
        }
    };
};

export const wrapAsync = (fn) => {
    return async (...args) => {
        try {
            return await fn(...args);
        } catch (error) {
            logError(error);
            throw error;
        }
    };
};

export const createSafeFunction = (fn, defaultValue = null) => {
    return (...args) => {
        try {
            return fn(...args);
        } catch (error) {
            logError(error);
            return defaultValue;
        }
    };
};

export const validateAndThrow = (condition, errorClass, message) => {
    if (!condition) {
        throw new errorClass(message);
    }
};

export const assertDefined = (value, message = 'Value is not defined') => {
    if (value === undefined || value === null) {
        throw new ValidationError(message);
    }
    return value;
};

export const assertNotEmpty = (value, message = 'Value cannot be empty') => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
        throw new ValidationError(message);
    }
    return value;
};

export const assertType = (value, type, message) => {
    if (typeof value !== type) {
        throw new ValidationError(
            message || `Expected ${type}, got ${typeof value}`
        );
    }
    return value;
};

export const assertInRange = (value, min, max, message) => {
    if (value < min || value > max) {
        throw new ValidationError(
            message || `Value must be between ${min} and ${max}`
        );
    }
    return value;
};

export const getErrorMessage = (error) => {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message;
    if (error.message) return error.message;
    return 'An unknown error occurred';
};

export const isSafeError = (error) => {
    return error instanceof AppError;
};

export const normalizeError = (error) => {
    if (error instanceof AppError) {
        return error;
    }

    if (typeof error === 'string') {
        return new AppError(error);
    }

    if (error instanceof Error) {
        return new AppError(error.message);
    }

    return new AppError('An unknown error occurred');
};

export const reportError = (error, context = {}) => {
    const errorLog = logError(error, context);

    if (typeof window !== 'undefined' && window.location) {
        try {
            navigator.sendBeacon('/api/errors', JSON.stringify(errorLog));
        } catch (err) {
            console.error('Failed to report error:', err);
        }
    }

    return errorLog;
};