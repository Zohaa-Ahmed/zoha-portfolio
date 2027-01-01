import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/portfolio";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zoha Ahmed — Software Engineer · Backend & AI",
  description:
    "Portfolio of Zoha Ahmed, a Software Engineer in Mumbai specializing in Java & Spring Boot backends, Python/FastAPI AI services, relational databases, and full-stack applications.",
  metadataBase: new URL(SITE_CONFIG.url),
  keywords: [
    "Zoha Ahmed",
    "Software Engineer",
    "Backend Engineer",
    "Java",
    "Spring Boot",
    "FastAPI",
    "Python",
    "TensorFlow",
    "Flutter",
    "Mumbai",
    "Portfolio",
  ],
  authors: [{ name: "Zoha Ahmed", url: SITE_CONFIG.githubUrl }],
  creator: "Zoha Ahmed",
  openGraph: {
    title: "Zoha Ahmed — Software Engineer · Backend & AI",
    description:
      "Building scalable Java & Spring Boot backends, Python/FastAPI AI services, and full-stack applications. BSc-IT (9.50 CGPA), Mumbai University.",
    url: SITE_CONFIG.url,
    siteName: "Zoha Ahmed",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zoha Ahmed — Software Engineer · Backend & AI",
    description:
      "Building scalable Java & Spring Boot backends, Python/FastAPI AI services, and full-stack applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF9FA" },
    { media: "(prefers-color-scheme: dark)", color: "#130D10" },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('zoha-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-bg text-text-primary font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
