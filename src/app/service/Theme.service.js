const themes = {
    light: {
        name: 'Light',
        colors: {
            background: '#ffffff',
            foreground: '#111827',
            primary: '#3b82f6',
            secondary: '#1f2937',
            accent: '#06b6d4',
            muted: '#e5e7eb',
            border: '#d1d5db',
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#06b6d4',
        },
        editor: {
            background: '#ffffff',
            text: '#1f2937',
            lineNumber: '#9ca3af',
            cursor: '#3b82f6',
            selection: '#dbeafe',
            keyword: '#d946ef',
            string: '#15803d',
            comment: '#6b7280',
        },
    },
    dark: {
        name: 'Dark',
        colors: {
            background: '#111827',
            foreground: '#f3f4f6',
            primary: '#3b82f6',
            secondary: '#9ca3af',
            accent: '#06b6d4',
            muted: '#374151',
            border: '#4b5563',
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#06b6d4',
        },
        editor: {
            background: '#0f172a',
            text: '#e2e8f0',
            lineNumber: '#475569',
            cursor: '#60a5fa',
            selection: '#1e293b',
            keyword: '#c084fc',
            string: '#86efac',
            comment: '#64748b',
        },
    },
};

const colorPresets = {
    default: '#3b82f6',
    purple: '#a855f7',
    green: '#10b981',
    red: '#ef4444',
    pink: '#ec4899',
    cyan: '#06b6d4',
    orange: '#f97316',
    indigo: '#4f46e5',
    rose: '#f43f5e',
    violet: '#7c3aed',
};

export const themeService = {
    getTheme(mode = 'light') {
        return themes[mode] || themes.light;
    },

    getAllThemes() {
        return Object.keys(themes).map((key) => ({
            id: key,
            name: themes[key].name,
            colors: themes[key].colors,
        }));
    },

    applyTheme(mode) {
        const theme = this.getTheme(mode);
        const root = document.documentElement;

        Object.entries(theme.colors).forEach(([key, value]) => {
            root.style.setProperty(`--color-${key}`, value);
        });

        if (mode === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        localStorage.setItem('theme', mode);
        return theme;
    },

    toggleTheme() {
        const current = localStorage.getItem('theme') || 'light';
        const next = current === 'light' ? 'dark' : 'light';
        return this.applyTheme(next);
    },

    setAccentColor(colorName) {
        const color = colorPresets[colorName] || colorName;
        document.documentElement.style.setProperty('--color-primary', color);
        document.documentElement.style.setProperty('--color-accent', color);
        localStorage.setItem('accentColor', colorName);
        return color;
    },

    getAccentColor() {
        return localStorage.getItem('accentColor') || 'default';
    },

    getColorPresets() {
        return Object.entries(colorPresets).map(([name, color]) => ({
            name,
            color,
        }));
    },

    createCustomTheme(name, colors) {
        const customTheme = {
            [name]: {
                name,
                colors,
            },
        };

        Object.assign(themes, customTheme);
        localStorage.setItem(`theme_${name}`, JSON.stringify(customTheme[name]));
        return customTheme[name];
    },

    getCustomTheme(name) {
        const stored = localStorage.getItem(`theme_${name}`);
        return stored ? JSON.parse(stored) : null;
    },

    deleteCustomTheme(name) {
        delete themes[name];
        localStorage.removeItem(`theme_${name}`);
        return true;
    },

    getSystemTheme() {
        if (typeof window !== 'undefined' && window.matchMedia) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        return 'light';
    },

    syncWithSystem() {
        const systemTheme = this.getSystemTheme();
        return this.applyTheme(systemTheme);
    },

    getEditorTheme(mode = 'light') {
        const theme = this.getTheme(mode);
        return theme.editor;
    },

    applyEditorTheme(mode) {
        const editorTheme = this.getEditorTheme(mode);
        const root = document.documentElement;

        Object.entries(editorTheme).forEach(([key, value]) => {
            root.style.setProperty(`--editor-${key}`, value);
        });

        return editorTheme;
    },

    getCurrentTheme() {
        return localStorage.getItem('theme') || 'light';
    },

    getThemeColors(mode) {
        return this.getTheme(mode).colors;
    },

    isDarkMode() {
        return this.getCurrentTheme() === 'dark';
    },

    updateThemeColor(colorKey, colorValue) {
        const root = document.documentElement;
        root.style.setProperty(`--color-${colorKey}`, colorValue);
        return true;
    },

    exportTheme(themeName) {
        const theme = themes[themeName] || this.getCustomTheme(themeName);
        if (!theme) return null;

        const json = JSON.stringify(theme, null, 2);
        const element = document.createElement('a');
        element.setAttribute(
            'href',
            'data:text/plain;charset=utf-8,' + encodeURIComponent(json)
        );
        element.setAttribute('download', `${themeName}-theme.json`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        return true;
    },

    importTheme(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const theme = JSON.parse(e.target.result);
                    const themeName = theme.name || 'imported-theme';
                    this.createCustomTheme(themeName, theme.colors);
                    resolve(themeName);
                } catch (error) {
                    reject(new Error('Invalid theme file'));
                }
            };

            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };

            reader.readAsText(file);
        });
    },

    getContrastColor(hexColor) {
        const r = parseInt(hexColor.slice(1, 3), 16);
        const g = parseInt(hexColor.slice(3, 5), 16);
        const b = parseInt(hexColor.slice(5, 7), 16);

        const brightness = (r * 299 + g * 587 + b * 114) / 1000;
        return brightness > 128 ? '#000000' : '#ffffff';
    },

    generateColorShade(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
        const B = Math.min(255, (num & 0x0000ff) + amt);

        return (
            '#' +
            (0x1000000 + (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
                (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
                (B < 255 ? (B < 1 ? 0 : B) : 255))
                .toString(16)
                .slice(1)
        );
    },

    getColorPalette(baseColor) {
        return {
            50: this.generateColorShade(baseColor, -40),
            100: this.generateColorShade(baseColor, -30),
            200: this.generateColorShade(baseColor, -20),
            300: this.generateColorShade(baseColor, -10),
            400: baseColor,
            500: baseColor,
            600: this.generateColorShade(baseColor, 10),
            700: this.generateColorShade(baseColor, 20),
            800: this.generateColorShade(baseColor, 30),
            900: this.generateColorShade(baseColor, 40),
        };
    },

    setDefaultTheme() {
        const systemTheme = this.getSystemTheme();
        this.applyTheme(systemTheme);
        return systemTheme;
    },
};