import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "五险一金计算器",
  description: "计算社保公积金缴纳金额",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <nav className="max-w-4xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-gray-900">五险一金计算器</h1>
              <div className="flex gap-6">
                <Link href="/" className="text-gray-600 hover:text-gray-900">首页</Link>
                <Link href="/upload" className="text-gray-600 hover:text-gray-900">上传数据</Link>
                <Link href="/results" className="text-gray-600 hover:text-gray-900">查看结果</Link>
              </div>
            </div>
          </nav>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}