import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VYBE — Responsible Social Media',
  description: 'User-controlled discovery, responsible moderation, and consent-based creation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased selection:bg-violet-500/30">{children}</body>
    </html>
  );
}
