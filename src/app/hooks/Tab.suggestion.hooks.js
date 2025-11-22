/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useCallback, useRef } from 'react';

export const useTabSuggestions = () => {
    const [suggestions, setSuggestions] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const debounceTimer = useRef(null);

    const languageSnippets = {
        JavaScript: {
            'console.log': 'console.log(${1:message});',
            'function': 'function ${1:name}(${2:params}) {\n  ${3}\n}',
            'arrow function': '(${1:params}) => {\n  ${2}\n}',
            'if statement': 'if (${1:condition}) {\n  ${2}\n}',
            'for loop': 'for (let i = 0; i < ${1:length}; i++) {\n  ${2}\n}',
            'map': '${1:array}.map(${2:item} => ${3})',
            'filter': '${1:array}.filter(${2:item} => ${3})',
            'reduce': '${1:array}.reduce((${2:acc}, ${3:item}) => ${4}, ${5:initial})',
            'async': 'async function ${1:name}() {\n  ${2}\n}',
            'try catch': 'try {\n  ${1}\n} catch (${2:error}) {\n  ${3}\n}',
            'fetch': 'fetch(${1:url})\n  .then(res => res.json())\n  .then(data => ${2})\n  .catch(err => ${3})',
            'promise': 'new Promise((${1:resolve}, ${2:reject}) => {\n  ${3}\n})',
        },
        Python: {
            'print': 'print(${1:message})',
            'def function': 'def ${1:function_name}(${2:params}):\n    ${3}',
            'if statement': 'if ${1:condition}:\n    ${2}',
            'for loop': 'for ${1:item} in ${2:iterable}:\n    ${3}',
            'list comprehension': '[${1:x} for ${2:x} in ${3:list}]',
            'dictionary': '{${1:key}: ${2:value}}',
            'class': 'class ${1:ClassName}:\n    def __init__(self, ${2:params}):\n        ${3}',
            'import': 'import ${1:module}',
            'with open': 'with open(${1:filename}, \'${2:r}\') as ${3:f}:\n    ${4}',
            'lambda': 'lambda ${1:x}: ${2}',
            'try except': 'try:\n    ${1}\nexcept ${2:Exception}:\n    ${3}',
            'comprehension': '[${1:x}} for ${2:x} in ${3:list} if ${4:condition}]',
        },
        Java: {
            'System.out.println': 'System.out.println(${1:message});',
            'public class': 'public class ${1:ClassName} {\n  ${2}\n}',
            'main method': 'public static void main(String[] args) {\n  ${1}\n}',
            'for loop': 'for (int i = 0; i < ${1:length}; i++) {\n  ${2}\n}',
            'if statement': 'if (${1:condition}) {\n  ${2}\n}',
            'method': 'public ${1:returnType} ${2:methodName}(${3:params}) {\n  ${4}\n}',
            'constructor': 'public ${1:ClassName}(${2:params}) {\n  ${3}\n}',
            'try catch': 'try {\n  ${1}\n} catch (${2:Exception} e) {\n  ${3}\n}',
            'class declaration': 'public class ${1:Name} extends ${2:Parent} {\n  ${3}\n}',
            'interface': 'public interface ${1:InterfaceName} {\n  ${2}\n}',
        },
        TypeScript: {
            'interface': 'interface ${1:Name} {\n  ${2:property}: ${3:type};\n}',
            'type': 'type ${1:Name} = ${2:type};',
            'function with types': 'function ${1:name}(${2:param}: ${3:type}): ${4:returnType} {\n  ${5}\n}',
            'async function': 'async function ${1:name}(): Promise<${2:type}> {\n  ${3}\n}',
            'class': 'class ${1:Name} {\n  private ${2:property}: ${3:type};\n  constructor(${4:params}) {\n    ${5}\n  }\n}',
            'arrow function': '(${1:param}: ${2:type}): ${3:returnType} => {\n  ${4}\n}',
            'enum': 'enum ${1:Name} {\n  ${2:Value} = \'${3:value}\',\n}',
            'generic': 'function ${1:name}<${2:T}>(${3:param}: ${4:T}): ${5:T} {\n  ${6}\n}',
        },
        Go: {
            'package main': 'package main',
            'import': 'import (\n  "${1:package}"\n)',
            'func main': 'func main() {\n  ${1}\n}',
            'fmt.Println': 'fmt.Println(${1:message})',
            'if statement': 'if ${1:condition} {\n  ${2}\n}',
            'for loop': 'for ${1:i}} := 0; ${1:i}} < ${2:length}; ${1:i}}++ {\n  ${3}\n}',
            'function': 'func ${1:name}(${2:params}) ${3:returnType} {\n  ${4}\n}',
            'struct': 'type ${1:Name} struct {\n  ${2:Field} ${3:Type}\n}',
            'error handling': 'if err != nil {\n  ${1}\n}',
        },
        default: {
            'function': 'function ${1:name}() {\n  ${2}\n}',
            'if': 'if (${1:condition}) {\n  ${2}\n}',
            'loop': 'for (${1:init}; ${2:condition}; ${3:increment}) {\n  ${4}\n}',
            'try catch': 'try {\n  ${1}\n} catch (${2:error}) {\n  ${3}\n}',
        },
    };

    const fetchTabSuggestions = useCallback(async (input, language) => {
        setIsLoading(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 100));

            const languageName = language?.name || 'JavaScript';
            const snippets = languageSnippets[languageName] || languageSnippets.default;

            const filtered = Object.keys(snippets)
                .filter((key) => key.toLowerCase().includes(input.toLowerCase()))
                .slice(0, 6)
                .map((key) => ({
                    label: key,
                    value: snippets[key],
                    type: 'snippet',
                    language: languageName,
                }));

            setSuggestions(filtered);
            setIsOpen(filtered.length > 0);
            setSelectedIndex(0);
        } catch (error) {
            console.error('Error fetching suggestions:', error);
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const debouncedFetch = useCallback(
        (input, language) => {
            if (debounceTimer.current) {
                clearTimeout(debounceTimer.current);
            }

            debounceTimer.current = setTimeout(() => {
                fetchTabSuggestions(input, language);
            }, 150);
        },
        [fetchTabSuggestions]
    );

    const selectSuggestion = useCallback((index) => {
        if (suggestions[index]) {
            setSelectedIndex(index);
            return suggestions[index];
        }
        return null;
    }, [suggestions]);

    const navigateSuggestions = useCallback(
        (direction) => {
            let newIndex = selectedIndex;

            if (direction === 'up') {
                newIndex = selectedIndex > 0 ? selectedIndex - 1 : suggestions.length - 1;
            } else if (direction === 'down') {
                newIndex = selectedIndex < suggestions.length - 1 ? selectedIndex + 1 : 0;
            }

            setSelectedIndex(newIndex);
            return suggestions[newIndex] || null;
        },
        [selectedIndex, suggestions]
    );

    const closeSuggestions = useCallback(() => {
        setIsOpen(false);
        setSuggestions([]);
    }, []);

    const clearSuggestions = useCallback(() => {
        setSuggestions([]);
        setSelectedIndex(0);
        setIsOpen(false);
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }
    }, []);

    return {
        suggestions,
        isOpen,
        selectedIndex,
        isLoading,
        fetchTabSuggestions,
        debouncedFetch,
        selectSuggestion,
        navigateSuggestions,
        closeSuggestions,
        clearSuggestions,
        setIsOpen,
    };
};