import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import BottomNav from '@/components/layout/BottomNav';
import ToastContainer from '@/components/ui/Toast';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'VitalLog - 健康管理アプリ',
  description:
    '体重、食事、運動、睡眠、水分を一元管理する健康トラッキングアプリ',
  keywords: ['健康', '体重管理', '食事記録', '運動記録', 'ヘルスケア'],
  openGraph: {
    title: 'VitalLog - 健康管理アプリ',
    description:
      '体重、食事、運動、睡眠、水分を一元管理する健康トラッキングアプリ',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 px-4 py-6 pb-20 md:pb-6">
            <div className="mx-auto max-w-4xl">{children}</div>
          </main>
        </div>
        <BottomNav />
        <ToastContainer />
      </body>
    </html>
  );
}
