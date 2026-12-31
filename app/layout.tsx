import type { Metadata } from "next";
import { Geist_Mono, Raleway } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yuno-icons.vercel.app"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Yuno icons — 15,099 Consistent Icons & 7 Signature Styles",
    template: "%s | Yuno icons",
  },
  description:
    "Browse, search, customize, and copy 15,099 consistent 24px icons across 7 tree-shakable styles (Plain, Pastel, Obsidian, Diamond, Spotlight, Metallic, Droplet). Free for web, React, and Figma.",
  keywords: [
    "icons",
    "free icons",
    "react icons",
    "yuno-icons",
    "svg icons",
    "ui icons",
    "design system",
    "figma plugin",
    "open source icons",
    "tree-shakable icons",
  ],
  authors: [{ name: "Jay Singh Chauhan", url: "https://jaysinghchauhan.com" }],
  creator: "Jay Singh Chauhan",
  openGraph: {
    type: "website",
    siteName: "Yuno icons",
    title: "Yuno icons — 15,099 Consistent Icons & 7 Signature Styles",
    description:
      "One consistent icon system with 15,099 normalized 24px icons, smart intent search, 7 signature styles, a tree-shakable npm package, and a Figma plugin.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Yuno icons — 15,000+ consistent 24px icons" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yuno icons — 15,099 Consistent Icons & 7 Signature Styles",
    description:
      "Browse, customize, copy SVG/PNG/JSX, or install via npm add yuno-icons.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Yuno icons",
      url: "https://yuno-icons.vercel.app",
      description:
        "One consistent icon system with 15,099 normalized 24px icons and 7 tree-shakable styles.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Yuno icons",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      url: "https://yuno-icons.vercel.app",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: {
        "@type": "Person",
        name: "Jay Singh Chauhan",
        url: "https://jaysinghchauhan.com",
      },
      sameAs: [
        "https://github.com/jaysinghchauhanexe/yuno-icons",
        "https://www.npmjs.com/package/yuno-icons",
      ],
    },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var r=localStorage.getItem("yuno-icons-prefs-v1");var d=r?JSON.parse(r).isDarkMode:undefined;if(typeof d!=="boolean"){d=window.matchMedia("(prefers-color-scheme: dark)").matches;}if(!d){document.documentElement.classList.add("light-theme");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${raleway.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body
        className="min-h-full selection:bg-orange-500/30 selection:text-white"
        style={{ backgroundColor: "var(--yuno-bg)", color: "var(--yuno-text)" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
