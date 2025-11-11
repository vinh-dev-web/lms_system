import { Inter, Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import '../../styles/globals.scss';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { ToastProvider } from '@/components/providers/ToastProvider';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Header } from '@/components/common/Header';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-inter',
});

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin', 'vietnamese'],
  display: 'swap',
  variable: '--font-be-vietnam',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata = {
  title: "LMS AI - Nền tảng hỗ trợ học tập thông minh",
  description: "LMS AI - Nền tảng hỗ trợ học tập thông minh dành cho sinh viên và giảng viên.",
  
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const messages = await getMessages();
  const { locale } = params;

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${inter.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <ToastProvider />
            <Header/>
            {children}

          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
