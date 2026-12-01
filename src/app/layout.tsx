import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Bill Generator - Professional Invoice & Receipt Maker',
  description: 'Create 30+ types of professional bills, invoices & receipts instantly. Live preview, bulk generation, PDF/ZIP export, GST compliant. First download free!',
  keywords: ['invoice generator', 'bill maker', 'receipt generator', 'GST invoice', 'bill generator', 'online invoice'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}