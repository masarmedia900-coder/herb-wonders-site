import type { Metadata } from 'next';
import { Noto_Kufi_Arabic, Inter, Outfit } from 'next/font/google';
import './globals.css';

const kufi = Noto_Kufi_Arabic({ subsets: ['arabic'], variable: '--font-kufi', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

export const metadata: Metadata = {
  title: 'Herb Wonders | هيرب واندرز',
  description: 'Egyptian exporter of medicinal and aromatic plants. مصدّر مصري متخصص في النباتات الطبية والعطرية.',
  openGraph: { images: ['/photos/hero.jpg'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${kufi.variable} ${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}
