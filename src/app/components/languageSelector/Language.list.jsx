'use client';

import React from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    Typography,
    Box,
    Chip,
    Grid,
    Divider,
} from '@mui/material';
import {
    Code2,
    BookOpen,
    Zap,
    Shield,
    Target,
    Award,
} from 'lucide-react';
import { motion } from 'framer-motion';

const LanguageList = ({ selectedLanguage }) => {
    const languageDetails = {
        JavaScript: {
            description: 'Lightweight, interpreted programming language.',
            runtime: 'Node.js / Browser',
            fileExtension: '.js',
            paradigm: 'Multi-paradigm',
            bestFor: 'Web Development, Frontend, Backend',
            difficulty: 'Easy',
            popularity: 'Very High',
            syntax: 'Dynamic',
            typing: 'Weakly Typed',
            features: ['Async/Await', 'Promises', 'Closures', 'Prototypes'],
        },
        Python: {
            description: 'High-level, interpreted language with simple syntax.',
            runtime: 'Python Interpreter',
            fileExtension: '.py',
            paradigm: 'Multi-paradigm',
            bestFor: 'Data Science, AI/ML, Web, Automation',
            difficulty: 'Easy',
            popularity: 'Very High',
            syntax: 'Clean & Readable',
            typing: 'Dynamically Typed',
            features: ['List Comprehension', 'Generators', 'Decorators', 'Context Managers'],
        },
        Java: {
            description: 'Object-oriented language with strong type system.',
            runtime: 'JVM',
            fileExtension: '.java',
            paradigm: 'Object-Oriented',
            bestFor: 'Enterprise, Android, Backend',
            difficulty: 'Medium',
            popularity: 'Very High',
            syntax: 'Verbose',
            typing: 'Statically Typed',
            features: ['Generics', 'Annotations', 'Interfaces', 'Abstract Classes'],
        },
        TypeScript: {
            description: 'Superset of JavaScript with static typing.',
            runtime: 'Node.js / Browser',
            fileExtension: '.ts',
            paradigm: 'Multi-paradigm',
            bestFor: 'Web Development, Large Projects',
            difficulty: 'Medium',
            popularity: 'High',
            syntax: 'JavaScript-like',
            typing: 'Statically Typed',
            features: ['Interfaces', 'Decorators', 'Generics', 'Namespaces'],
        },
        Go: {
            description: 'Compiled language designed for concurrent programming.',
            runtime: 'Native Binary',
            fileExtension: '.go',
            paradigm: 'Procedural',
            bestFor: 'Cloud Computing, Microservices',
            difficulty: 'Medium',
            popularity: 'High',
            syntax: 'Simple & Clean',
            typing: 'Statically Typed',
            features: ['Goroutines', 'Channels', 'Interfaces', 'Packages'],
        },
        Rust: {
            description: 'Systems programming language with memory safety.',
            runtime: 'Native Binary',
            fileExtension: '.rs',
            paradigm: 'Multi-paradigm',
            bestFor: 'Systems, Performance-critical',
            difficulty: 'Hard',
            popularity: 'Growing',
            syntax: 'Complex',
            typing: 'Statically Typed',
            features: ['Ownership', 'Borrowing', 'Lifetimes', 'Traits'],
        },
        C: {
            description: 'Low-level language with minimal abstraction.',
            runtime: 'Native Binary',
            fileExtension: '.c',
            paradigm: 'Procedural',
            bestFor: 'Systems, Embedded, Performance',
            difficulty: 'Hard',
            popularity: 'High',
            syntax: 'Minimal',
            typing: 'Statically Typed',
            features: ['Pointers', 'Manual Memory', 'Preprocessor', 'Macros'],
        },
        'C++': {
            description: 'General-purpose language with object-oriented features.',
            runtime: 'Native Binary',
            fileExtension: '.cpp',
            paradigm: 'Multi-paradigm',
            bestFor: 'Game Development, Performance',
            difficulty: 'Hard',
            popularity: 'High',
            syntax: 'Complex',
            typing: 'Statically Typed',
            features: ['Templates', 'STL', 'Operator Overloading', 'Virtual Functions'],
        },
        'C#': {
            description: 'Modern object-oriented language on .NET platform.',
            runtime: '.NET',
            fileExtension: '.cs',
            paradigm: 'Object-Oriented',
            bestFor: 'Desktop, Game (Unity), Web',
            difficulty: 'Medium',
            popularity: 'High',
            syntax: 'Similar to Java',
            typing: 'Statically Typed',
            features: ['LINQ', 'Async/Await', 'Properties', 'Delegates'],
        },
        PHP: {
            description: 'Server-side scripting language for web development.',
            runtime: 'Web Server',
            fileExtension: '.php',
            paradigm: 'Multi-paradigm',
            bestFor: 'Web Development, Backends',
            difficulty: 'Easy',
            popularity: 'High',
            syntax: 'Simple',
            typing: 'Weakly Typed',
            features: ['Type Declarations', 'Namespaces', 'Traits', 'Attributes'],
        },
    };

    const details = languageDetails[selectedLanguage?.name] || languageDetails.JavaScript;

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy':
                return 'success';
            case 'Medium':
                return 'warning';
            case 'Hard':
                return 'error';
            default:
                return 'default';
        }
    };

    const getPopularityIcon = (popularity) => {
        switch (popularity) {
            case 'Very High':
                return <Award className="w-4 h-4" />;
            case 'High':
                return <Target className="w-4 h-4" />;
            case 'Growing':
                return <Zap className="w-4 h-4" />;
            default:
                return <Code2 className="w-4 h-4" />;
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 },
        },
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
        >
            <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
                    <CardHeader className="bg-blue-50 dark:bg-blue-900 pb-3">
                        <Box className="flex items-center gap-2">
                            <Code2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            <Typography variant="h6" className="font-bold text-gray-900 dark:text-white">
                                Language Overview
                            </Typography>
                        </Box>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <Typography variant="body2" className="text-gray-700 dark:text-gray-300 mb-4">
                            {details.description}
                        </Typography>
                        <Divider className="my-3 dark:bg-gray-700" />
                        <Box className="space-y-3">
                            <Box className="flex items-center justify-between">
                                <Typography variant="caption" className="text-gray-600 dark:text-gray-400 font-semibold">
                                    File Extension
                                </Typography>
                                <Chip
                                    label={details.fileExtension}
                                    size="small"
                                    variant="outlined"
                                    className="dark:text-gray-300 dark:border-gray-600"
                                />
                            </Box>
                            <Box className="flex items-center justify-between">
                                <Typography variant="caption" className="text-gray-600 dark:text-gray-400 font-semibold">
                                    Runtime
                                </Typography>
                                <Typography variant="caption" className="text-gray-900 dark:text-white">
                                    {details.runtime}
                                </Typography>
                            </Box>
                        </Box>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
                    <CardHeader className="bg-green-50 dark:bg-green-900 pb-3">
                        <Box className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                            <Typography variant="h6" className="font-bold text-gray-900 dark:text-white">
                                Language Characteristics
                            </Typography>
                        </Box>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <Grid container spacing={2}>
                            <Grid item xs={6} sm={3}>
                                <Box className="text-center">
                                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                                        Paradigm
                                    </Typography>
                                    <Typography variant="body2" className="font-semibold text-gray-900 dark:text-white mt-1">
                                        {details.paradigm}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <Box className="text-center">
                                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                                        Typing
                                    </Typography>
                                    <Typography variant="body2" className="font-semibold text-gray-900 dark:text-white mt-1">
                                        {details.typing}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <Box className="text-center">
                                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                                        Difficulty
                                    </Typography>
                                    <Box className="mt-1">
                                        <Chip
                                            label={details.difficulty}
                                            size="small"
                                            color={getDifficultyColor(details.difficulty)}
                                            variant="filled"
                                        />
                                    </Box>
                                </Box>
                            </Grid>
                            <Grid item xs={6} sm={3}>
                                <Box className="text-center">
                                    <Typography variant="caption" className="text-gray-600 dark:text-gray-400">
                                        Popularity
                                    </Typography>
                                    <Box className="mt-1 flex justify-center gap-1">
                                        {getPopularityIcon(details.popularity)}
                                        <Typography variant="caption" className="text-gray-900 dark:text-white">
                                            {details.popularity}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
                    <CardHeader className="bg-purple-50 dark:bg-purple-900 pb-3">
                        <Box className="flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            <Typography variant="h6" className="font-bold text-gray-900 dark:text-white">
                                Best For
                            </Typography>
                        </Box>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <Typography variant="body2" className="text-gray-700 dark:text-gray-300">
                            {details.bestFor}
                        </Typography>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
                    <CardHeader className="bg-orange-50 dark:bg-orange-900 pb-3">
                        <Box className="flex items-center gap-2">
                            <Zap className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                            <Typography variant="h6" className="font-bold text-gray-900 dark:text-white">
                                Key Features
                            </Typography>
                        </Box>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <Box className="flex flex-wrap gap-2">
                            {details.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <Chip
                                        label={feature}
                                        size="small"
                                        variant="outlined"
                                        className="dark:text-blue-400 dark:border-blue-400"
                                    />
                                </motion.div>
                            ))}
                        </Box>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
};

export default LanguageList;