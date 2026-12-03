import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "阳's AI 视频带货系统",
  description: "微信视频号达人带货 AI 内容生产工作台"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
