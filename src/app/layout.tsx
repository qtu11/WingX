import type { Metadata, Viewport } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/global.css';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#03060c',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'WingX | Autonomous AI UAV Logistics',
  description:
    'Nền tảng điều phối logistics tầm thấp ứng dụng UAV & AI. Hành lang tiên phong Cần Giờ ↔ Thạnh An — Dự án PIONER 2026 (UEF TP.HCM).',
  openGraph: {
    title: 'WingX | Autonomous AI UAV Logistics',
    description:
      'Low-altitude autonomous logistics orchestration linking VTOL UAVs with ground fulfillment across Vietnam.',
    type: 'website',
    locale: 'vi_VN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
