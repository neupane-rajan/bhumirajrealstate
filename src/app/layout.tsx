import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { COMPANY_INFO } from '@/lib/company';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: `${COMPANY_INFO.nameEn} | ${COMPANY_INFO.nameNe}`,
  description: COMPANY_INFO.tagline,
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ne" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-white font-sans text-[#3a3f47] antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
