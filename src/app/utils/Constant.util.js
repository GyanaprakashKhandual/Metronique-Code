export const APP_NAME = 'CodeSync';
export const APP_VERSION = '1.0.0';
export const APP_DESCRIPTION = 'Advanced online compiler supporting 50+ programming languages';

export const STORAGE_KEYS = {
    CURRENT_CODE: 'currentCode',
    CODE_HISTORY: 'codeHistory',
    SELECTED_LANGUAGE: 'selectedLanguage',
    RECENT_LANGUAGES: 'recentLanguages',
    FAVORITE_LANGUAGES: 'favoriteLanguages',
    THEME: 'theme',
    THEME_MODE: 'themeMode',
    FONT_SIZE: 'fontSize',
    TAB_SIZE: 'tabSize',
    LINE_WRAP: 'lineWrap',
    USER_PREFERENCES: 'userPreferences',
    SNIPPETS: 'snippets',
    EXECUTION_HISTORY: 'executionHistory',
    ACCENT_COLOR: 'accentColor',
};

export const DEFAULT_PREFERENCES = {
    theme: 'light',
    fontSize: 14,
    tabSize: 4,
    lineWrap: true,
    autoSave: true,
    showLineNumbers: true,
    codeFolding: false,
    useSpaces: true,
};

export const FONT_SIZES = {
    MIN: 8,
    MAX: 28,
    DEFAULT: 14,
    SMALL: 12,
    MEDIUM: 14,
    LARGE: 18,
};

export const EDITOR_SETTINGS = {
    DEFAULT_LANGUAGE: 'JavaScript',
    MAX_CODE_LENGTH: 100000,
    MAX_HISTORY_ITEMS: 100,
    MAX_EXECUTION_HISTORY: 50,
    AUTO_SAVE_DELAY: 5000,
    EXECUTION_TIMEOUT: 5000,
};

export const TOAST_DURATION = {
    SHORT: 2000,
    NORMAL: 4000,
    LONG: 6000,
};

export const TOAST_POSITIONS = {
    TOP_LEFT: 'top-left',
    TOP_RIGHT: 'top-right',
    TOP_CENTER: 'top-center',
    BOTTOM_LEFT: 'bottom-left',
    BOTTOM_RIGHT: 'bottom-right',
    BOTTOM_CENTER: 'bottom-center',
};

export const LANGUAGE_CATEGORIES = [
    'Web',
    'Mobile',
    'Backend',
    'Systems',
    'Enterprise',
    'Data Science',
    'Scripting',
    'Functional',
    'JVM',
    'Database',
    'Markup',
    'Styling',
    'Graphics',
    'Blockchain',
    'Cryptography',
    'Concurrent',
    'Logic',
    'Low-Level',
];

export const KEYBOARD_SHORTCUTS = {
    RUN_CODE: 'Ctrl+Enter',
    SAVE_CODE: 'Ctrl+S',
    FORMAT_CODE: 'Shift+Alt+F',
    FIND: 'Ctrl+F',
    REPLACE: 'Ctrl+H',
    SELECT_ALL: 'Ctrl+A',
    UNDO: 'Ctrl+Z',
    REDO: 'Ctrl+Y',
    TOGGLE_THEME: 'Ctrl+Shift+T',
    AI_SUGGESTIONS: 'Ctrl+Space',
    OPEN_SETTINGS: 'Ctrl+,',
};

export const ERROR_MESSAGES = {
    CODE_EMPTY: 'Code cannot be empty',
    COMPILATION_FAILED: 'Compilation failed',
    EXECUTION_TIMEOUT: 'Code execution timed out',
    INVALID_CODE: 'Invalid code syntax',
    LANGUAGE_NOT_SUPPORTED: 'Language is not supported',
    FILE_NOT_FOUND: 'File not found',
    INVALID_INPUT: 'Invalid input provided',
    STORAGE_ERROR: 'Storage operation failed',
};

export const SUCCESS_MESSAGES = {
    CODE_SAVED: 'Code saved successfully',
    CODE_RESET: 'Code has been reset',
    CODE_COPIED: 'Code copied to clipboard',
    CODE_FORMATTED: 'Code formatted successfully',
    COMPILATION_SUCCESS: 'Code executed successfully',
    LINK_COPIED: 'Link copied to clipboard',
    SETTINGS_SAVED: 'Settings saved successfully',
};

export const COLOR_PALETTE = {
    PRIMARY: '#3b82f6',
    SECONDARY: '#1f2937',
    SUCCESS: '#10b981',
    ERROR: '#ef4444',
    WARNING: '#f59e0b',
    INFO: '#06b6d4',
    LIGHT_BG: '#ffffff',
    DARK_BG: '#111827',
    LIGHT_TEXT: '#111827',
    DARK_TEXT: '#f3f4f6',
};

export const API_ENDPOINTS = {
    BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
    COMPILE: '/compile',
    EXECUTE: '/execute',
    VALIDATE: '/validate',
    FORMAT: '/format',
    ANALYZE: '/analyze',
};

export const REGEX_PATTERNS = {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
    HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
    VARIABLE_NAME: /^[a-zA-Z_$][a-zA-Z0-9_$]*$/,
    FUNCTION_NAME: /^[a-zA-Z_$][a-zA-Z0-9_$]*\s*\(/,
};

export const SYNTAX_HIGHLIGHTER_THEME = {
    LIGHT: 'light',
    DARK: 'dark',
    AUTO: 'auto',
};

export const CODE_EXECUTION_STATUS = {
    IDLE: 'idle',
    RUNNING: 'running',
    SUCCESS: 'success',
    ERROR: 'error',
    TIMEOUT: 'timeout',
};

export const STORAGE_LIMITS = {
    MAX_CODE_SIZE: 5 * 1024 * 1024,
    MAX_STORAGE: 10 * 1024 * 1024,
    WARNING_THRESHOLD: 0.8,
};

export const ANIMATION_DURATION = {
    FAST: 0.2,
    NORMAL: 0.3,
    SLOW: 0.5,
};

export const DEBOUNCE_DELAYS = {
    SHORT: 150,
    NORMAL: 300,
    LONG: 500,
};

export const RATE_LIMITS = {
    COMPILATION_PER_MINUTE: 60,
    SUGGESTIONS_PER_MINUTE: 100,
    FILE_UPLOAD_MB: 10,
};

export const SUPPORTED_THEMES = [
    { name: 'Light', value: 'light' },
    { name: 'Dark', value: 'dark' },
    { name: 'Auto', value: 'auto' },
];

export const SUPPORTED_FONTS = [
    { name: 'Roboto Mono', value: 'roboto-mono' },
    { name: 'Courier New', value: 'courier' },
    { name: 'Consolas', value: 'consolas' },
    { name: 'Menlo', value: 'menlo' },
    { name: 'Monaco', value: 'monaco' },
    { name: 'JetBrains Mono', value: 'jetbrains' },
    { name: 'Fira Code', value: 'fira-code' },
];

export const TAB_SIZES = [2, 4, 8];

export const LINE_NUMBERS_OPTIONS = [true, false];

export const EXECUTION_ENVIRONMENT = {
    TIMEOUT: 5000,
    MAX_OUTPUT_LENGTH: 10000,
    MAX_MEMORY: 256,
};

export const FEATURE_FLAGS = {
    ENABLE_AI_SUGGESTIONS: true,
    ENABLE_CODE_SHARING: true,
    ENABLE_OFFLINE_MODE: true,
    ENABLE_CODE_ANALYTICS: false,
    ENABLE_COLLABORATIVE_EDITING: false,
};

export const MENU_ITEMS = {
    FILE: 'file',
    EDIT: 'edit',
    VIEW: 'view',
    TOOLS: 'tools',
    HELP: 'help',
};

export const SOCIAL_LINKS = {
    GITHUB: 'https://github.com',
    TWITTER: 'https://twitter.com',
    LINKEDIN: 'https://linkedin.com',
    DISCORD: 'https://discord.com',
};

export const DOCUMENTATION_LINKS = {
    GETTING_STARTED: '/docs/getting-started',
    API_REFERENCE: '/docs/api',
    KEYBOARD_SHORTCUTS: '/docs/shortcuts',
    FAQ: '/docs/faq',
    TROUBLESHOOTING: '/docs/troubleshooting',
};