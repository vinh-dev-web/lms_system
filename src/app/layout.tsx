import { Inter, Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.scss';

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
      <body>{children}</body>
    </html>
  );
}