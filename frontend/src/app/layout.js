import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Voice Agent Pro — Intelligent Multilingual AI Voice Assistant',
  description: 'Your intelligent AI voice assistant speaking English, Telugu, Tamil, Hindi & Malayalam. Manage reminders, calls, tasks, and your daily life — hands-free.',
  keywords: 'voice assistant, AI, multilingual, Telugu, Tamil, Hindi, Malayalam, reminders, SaaS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
