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
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0A0F1D] text-slate-100 selection:bg-blue-500/30 selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}
