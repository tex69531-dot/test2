import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "To-Do",
  description: "localStorage에만 저장하는 간단한 할 일 목록",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
