import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taranpreet Singh Saggu | AI Engineer",
  description:
    "AI engineer portfolio focused on agentic RAG, deep learning research, and production-ready ML systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
