import { ThemeProvider } from './scripts/Theme.script';
import { EditorProvider } from './scripts/Editor.script';
import { LanguageProvider } from './scripts/Language.script';
import { CompilerProvider } from './scripts/Compiler.script';
import './globals.css'

export const metadata = {
  title: 'CodeSync - Online Compiler',
  description: 'Advanced online compiler supporting 50+ programming languages with AI-powered suggestions',
  keywords: ['compiler', 'code editor', 'online IDE', 'programming', 'JavaScript', 'Python', 'Java'],
  author: 'CodeSync Team',
  charset: 'UTF-8',
  viewport: 'width=device-width, initial-scale=1.0',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://codesync.com',
    siteName: 'CodeSync',
    title: 'CodeSync - Online Compiler',
    description: 'Advanced online compiler supporting 50+ programming languages',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CodeSync',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeSync - Online Compiler',
    description: 'Advanced online compiler supporting 50+ programming languages',
    image: '/twitter-image.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="description" content={metadata.description} />
        <meta name="keywords" content={metadata.keywords.join(', ')} />
      </head>
      <body className="bg-white dark:bg-gray-900 transition-colors duration-300">
        <ThemeProvider>
          <LanguageProvider>
            <EditorProvider>
              <CompilerProvider>
                {children}
              </CompilerProvider>
            </EditorProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}