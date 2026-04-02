import type { Metadata } from "next";
import "../src/app/globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { LanguageProvider } from "@/components/providers/language-provider";

export const metadata: Metadata = {
  title: "NexusAI",
  description: "Discover, compare, and explore AI models.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
