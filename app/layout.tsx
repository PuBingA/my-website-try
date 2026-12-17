import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "./site-chrome";

export const metadata: Metadata = {
  title: "About CHEN FUBIN",
  description: "CHEN FUBIN 的个人简历与项目展示。",
  icons: { icon: "/assets/site-avatar.png" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
