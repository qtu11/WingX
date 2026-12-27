import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@/styles/tokens.css';
import '@/styles/global.css';

export const viewport: Viewport = {
  themeColor: '#08182b',
  width: 'device-width',
  initialScale: 1,
};

const title = 'WingX | Điều phối giao hàng bằng UAV';
const description = 'Dự án WingX phát triển phần mềm ghép đơn và điều phối máy bay không người lái. Khám phá tuyến khảo sát Cần Giờ – Thạnh An và mô phỏng một chuyến giao hàng.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'vi_VN' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
