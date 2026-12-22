import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'VYBE — Your Feed. Your Choice. Your VYBE.',
  description:
    'A responsible social media platform focused on user-controlled discovery, content transparency, and consent-based creation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen antialiased selection:bg-violet-500/30">
        <ThemeProvider />
        {children}
      </body>
    </html>
  );
}
