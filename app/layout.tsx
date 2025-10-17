import type { Metadata } from 'next';
import { Inter, Archivo } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/app-providers';
import { Toaster } from '@/components/ui/toaster';
import { detectLocale } from '@/lib/i18n/get-locale';
import { loadMessages } from '@/lib/i18n/config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: 'examOra • AI-powered prep for high-stakes exams',
  description:
    'examOra blends authentic exam simulations, rubric-aligned feedback, and adaptive planning to help you reach your target score confidently.'
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const locale = await detectLocale();
  const messages = await loadMessages(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.variable} ${archivo.variable}`}>
        <AppProviders locale={locale} messages={messages}>
          {children}
          <Toaster />
        </AppProviders>
      </body>
    </html>
  );
}
