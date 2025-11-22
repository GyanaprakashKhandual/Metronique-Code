export const storageService = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Error saving ${key} to localStorage:`, error);
            return false;
        }
    },

    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error(`Error reading ${key} from localStorage:`, error);
            return defaultValue;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from localStorage:`, error);
            return false;
        }
    },

    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    },

    exists(key) {
        return localStorage.getItem(key) !== null;
    },

    getAll() {
        const items = {};
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                items[key] = this.get(key);
            }
        } catch (error) {
            console.error('Error getting all items from localStorage:', error);
        }
        return items;
    },

    saveCode(languageName, code) {
        const key = `code_${languageName}`;
        return this.set(key, {
            code,
            language: languageName,
            timestamp: new Date().toISOString(),
        });
    },

    getCode(languageName) {
        const key = `code_${languageName}`;
        return this.get(key, { code: '', language: languageName });
    },

    saveCodeHistory(entry) {
        const history = this.getCodeHistory();
        history.push({
            ...entry,
            id: Date.now(),
            timestamp: new Date().toISOString(),
        });

        const maxHistory = 100;
        if (history.length > maxHistory) {
            history.shift();
        }

        return this.set('codeHistory', history);
    },

    getCodeHistory() {
        return this.get('codeHistory', []);
    },

    clearCodeHistory() {
        return this.remove('codeHistory');
    },

    savePreferences(preferences) {
        return this.set('userPreferences', {
            ...this.getPreferences(),
            ...preferences,
            lastUpdated: new Date().toISOString(),
        });
    },

    getPreferences() {
        return this.get('userPreferences', {
            theme: 'light',
            fontSize: 14,
            tabSize: 4,
            lineWrap: true,
            autoSave: true,
        });
    },

    saveSnippet(snippet) {
        const snippets = this.getSnippets();
        snippets.push({
            ...snippet,
            id: Date.now(),
            createdAt: new Date().toISOString(),
        });
        return this.set('snippets', snippets);
    },

    getSnippets() {
        return this.get('snippets', []);
    },

    deleteSnippet(id) {
        const snippets = this.getSnippets().filter((s) => s.id !== id);
        return this.set('snippets', snippets);
    },

    getSnippetsByLanguage(language) {
        const snippets = this.getSnippets();
        return snippets.filter((s) => s.language === language);
    },

    saveExecution(execution) {
        const executions = this.getExecutionHistory();
        executions.push({
            ...execution,
            id: Date.now(),
            timestamp: new Date().toISOString(),
        });

        const maxExecutions = 50;
        if (executions.length > maxExecutions) {
            executions.shift();
        }

        return this.set('executionHistory', executions);
    },

    getExecutionHistory() {
        return this.get('executionHistory', []);
    },

    clearExecutionHistory() {
        return this.remove('executionHistory');
    },

    getExecutionsByLanguage(language) {
        const history = this.getExecutionHistory();
        return history.filter((e) => e.language === language);
    },

    saveTheme(theme) {
        return this.set('theme', {
            mode: theme,
            lastUpdated: new Date().toISOString(),
        });
    },

    getTheme() {
        return this.get('theme', { mode: 'light' });
    },

    saveFavoriteLanguage(language) {
        const favorites = this.getFavoriteLanguages();
        if (!favorites.find((l) => l.id === language.id)) {
            favorites.push(language);
        }
        return this.set('favoriteLanguages', favorites);
    },

    removeFavoriteLanguage(languageId) {
        const favorites = this.getFavoriteLanguages().filter((l) => l.id !== languageId);
        return this.set('favoriteLanguages', favorites);
    },

    getFavoriteLanguages() {
        return this.get('favoriteLanguages', []);
    },

    isFavoriteLanguage(languageId) {
        return this.getFavoriteLanguages().some((l) => l.id === languageId);
    },

    saveRecentLanguage(language) {
        const recent = this.getRecentLanguages();
        const filtered = recent.filter((l) => l.id !== language.id);
        filtered.unshift(language);

        const maxRecent = 10;
        if (filtered.length > maxRecent) {
            filtered.pop();
        }

        return this.set('recentLanguages', filtered);
    },

    getRecentLanguages() {
        return this.get('recentLanguages', []);
    },

    exportData() {
        return {
            preferences: this.getPreferences(),
            codeHistory: this.getCodeHistory(),
            snippets: this.getSnippets(),
            executionHistory: this.getExecutionHistory(),
            favorites: this.getFavoriteLanguages(),
            recent: this.getRecentLanguages(),
            theme: this.getTheme(),
            exportedAt: new Date().toISOString(),
        };
    },

    importData(data) {
        try {
            if (data.preferences) this.savePreferences(data.preferences);
            if (data.codeHistory) this.set('codeHistory', data.codeHistory);
            if (data.snippets) this.set('snippets', data.snippets);
            if (data.executionHistory) this.set('executionHistory', data.executionHistory);
            if (data.favorites) this.set('favoriteLanguages', data.favorites);
            if (data.recent) this.set('recentLanguages', data.recent);
            if (data.theme) this.saveTheme(data.theme.mode);
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    },

    getStorageSize() {
        let size = 0;
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                const value = localStorage.getItem(key);
                size += key.length + value.length;
            }
        } catch (error) {
            console.error('Error calculating storage size:', error);
        }
        return {
            bytes: size,
            kilobytes: Math.round(size / 1024),
            megabytes: Math.round((size / 1024) * 100) / 100,
        };
    },

    clearOldData(days = 30) {
        const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
        const history = this.getCodeHistory().filter(
            (item) => new Date(item.timestamp).getTime() > cutoff
        );
        const executions = this.getExecutionHistory().filter(
            (item) => new Date(item.timestamp).getTime() > cutoff
        );

        this.set('codeHistory', history);
        this.set('executionHistory', executions);

        return {
            historyItems: this.getCodeHistory().length,
            executionItems: this.getExecutionHistory().length,
        };
    },

    backup() {
        const backup = this.exportData();
        const filename = `codesync-backup-${Date.now()}.json`;
        const element = document.createElement('a');
        element.setAttribute(
            'href',
            'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(backup, null, 2))
        );
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        return true;
    },
};