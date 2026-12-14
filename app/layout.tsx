import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Schibsted Grotesk (SIL OFL 1.1, see ./fonts/SchibstedGrotesk-OFL.txt), self-hosted.
const sans = localFont({
  src: "./fonts/SchibstedGrotesk-Variable.woff2",
  weight: "400 900",
  style: "normal",
  display: "swap",
  variable: "--font-schibsted",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const siteUrl = "https://shahryara.ir";
const title = "Shahryar Aboutorabi | Fullstack AI Engineer";
const description =
  "Shahryar Aboutorabi is a Fullstack AI Engineer in Amsterdam with 10+ years building production web products, RAG pipelines, document intelligence, and agentic systems with LangGraph, CrewAI, LangChain, and MCP.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Shahryar Aboutorabi",
  },
  description,
  applicationName: "Shahryar Aboutorabi",
  keywords: [
    "Shahryar Aboutorabi",
    "Fullstack AI Engineer",
    "AI Engineer Amsterdam",
    "RAG systems",
    "retrieval augmented generation",
    "agentic systems",
    "AI agents",
    "LangGraph",
    "CrewAI",
    "LangChain",
    "MCP",
    "document intelligence",
    "Next.js developer",
    "TypeScript",
    "Python",
    "FastAPI",
  ],
  authors: [{ name: "Shahryar Aboutorabi", url: siteUrl }],
  creator: "Shahryar Aboutorabi",
  publisher: "Shahryar Aboutorabi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shahryar Aboutorabi",
    locale: "en_US",
    title,
    description,
    images: [
      {
        url: "/images/avatar.png",
        width: 300,
        height: 300,
        alt: "Portrait of Shahryar Aboutorabi, Fullstack AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/images/avatar.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/favicon.ico",
    shortcut: "/images/favicon.ico",
    apple: "/images/200.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let stored = null;
            try {
              stored = window.localStorage.getItem('theme');
            } catch (err) {
              stored = null;
            }
            const dark = stored === 'light' ? false : true;
            document.documentElement.classList.toggle('dark', dark);
          })();
        ` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
