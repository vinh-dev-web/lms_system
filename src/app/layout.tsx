import { Inter, Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.scss';
import { Header } from '@/components/common/Header';
import { title } from 'process';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { ToastProvider } from '@/components/providers/ToastProvider';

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

  title:"LMS AI - Nền tảng hỗ trợ học tập thông minh",
  description: "LMS AI - Nền tảng hỗ trợ học tập thông minh dành cho sinh viên và giảng viên.",
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html 
      lang="vi" 
      className={`${inter.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >

             <body>
      <ThemeProvider>
              <Header />
              {children}
              <ToastProvider />
      </ThemeProvider>
              </body>
 
    </html>
  );
}