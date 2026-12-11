import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Koda API — Unified API Development, Mocking & Testing Suite",
  description:
    "Build, mock, test, and collaborate on APIs faster with Koda API. Native desktop app for macOS, Windows, and Linux.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
