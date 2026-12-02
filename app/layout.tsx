import type { Metadata, Viewport } from "next";
import "@fontsource/syne/700.css";
import "@fontsource/syne/800.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { AmbientSpotlight } from "@/components/layout/AmbientSpotlight";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { FloatingDock } from "@/components/layout/FloatingDock";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arvindvarma.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Arvind Varma — Full-Stack Engineer & GenAI Engineer",
    template: "%s | Arvind Varma",
  },
  description:
    "Portfolio of Arvind Varma — Full-Stack Engineer, GenAI Engineer, and Software Product Builder specializing in React, Next.js, Node.js, Go, Python/FastAPI, RAG pipelines, and cloud infrastructure.",
  keywords: [
    "Arvind Varma",
    "Full-Stack Engineer",
    "GenAI Engineer",
    "Next.js",
    "React Native",
    "Go",
    "Node.js",
    "FastAPI",
    "LangChain",
    "RAG",
    "PhilBlocks",
    "Playrz",
  ],
  authors: [{ name: profile.name, url: profile.contact.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Arvind Varma — Full-Stack Engineer & GenAI Engineer",
    description:
      "I engineer modern web applications, intelligent AI systems and scalable digital experiences — from architecture to production.",
    siteName: "Arvind Varma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arvind Varma — Full-Stack Engineer & GenAI Engineer",
    description:
      "Full-Stack & GenAI Engineer building production web, mobile, and RAG systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.contact.email}`,
  url: siteUrl,
  sameAs: [profile.contact.github, profile.contact.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajapur, Chitrakoot",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('arvind-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');}else{document.documentElement.classList.remove('light');document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <ThemeProvider>
          <AmbientSpotlight />
          <ScrollProgress />
          <CustomCursor />
          <CommandPalette />
          <Navbar />
          {children}
          <FloatingDock />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
