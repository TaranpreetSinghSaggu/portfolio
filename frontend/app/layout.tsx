import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thetaran.dev"),
  title: "Taranpreet Singh Saggu | AI Engineer",
  description:
    "AI engineer and Gurmat Darbar co-founder. Explore MCPilot, StockLens, local LLM systems, and deep learning research at IIT Mandi.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Taranpreet Singh Saggu | AI Engineer",
    description: "From an idea to an intelligent, working product. Agentic AI, deep learning, and end-to-end engineering.",
    url: "https://thetaran.dev",
    type: "website",
    locale: "en_IN",
  },
};

// Apply the saved preference before paint without different server/client markup.
const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
