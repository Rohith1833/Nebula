import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEBULA | Autonomous Incident Intelligence",
  description: "AI-Powered Multi-Agent Incident Response SaaS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`font-body bg-void text-bone antialiased min-h-screen selection:bg-amber selection:text-void overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
