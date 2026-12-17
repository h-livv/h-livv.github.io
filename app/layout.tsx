import type { Metadata } from "next";
import { Inter, JetBrains_Mono, EB_Garamond } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const garamond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "Harliv Singh is a mathematics and ECE student at BITS Pilani, Goa, working on quantum simulation of lattice gauge theories and scientific computing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://harliv.dev"),
  title: {
    default: "Harliv Singh | Quantum Simulation & Scientific Computing",
    template: "%s | Harliv Singh",
  },
  description,
  applicationName: "Harliv Singh",
  authors: [{ name: "Harliv Singh", url: "https://harliv.dev/" }],
  creator: "Harliv Singh",
  publisher: "Harliv Singh",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Harliv Singh | Quantum Simulation & Scientific Computing",
    description,
    url: "https://harliv.dev/",
    siteName: "Harliv Singh",
    type: "website",
    images: [{ url: "/images/social-card.png", width: 1200, height: 630, alt: "Harliv Singh — Mathematics, AI & Computational Research" }],
  },
  twitter: { card: "summary_large_image", title: "Harliv Singh | Quantum Simulation & Scientific Computing", description, images: ["/images/social-card.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${garamond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://harliv.dev/#website",
                  name: "Harliv Singh",
                  url: "https://harliv.dev/",
                  description,
                  publisher: { "@id": "https://harliv.dev/#person" },
                },
                {
                  "@type": "Person",
                  "@id": "https://harliv.dev/#person",
                  name: "Harliv Singh",
                  url: "https://harliv.dev/",
                  description,
                  affiliation: { "@type": "CollegeOrUniversity", name: "BITS Pilani, Goa Campus" },
                  sameAs: ["https://github.com/h-livv", "https://www.linkedin.com/in/h-livv/"],
                  knowsAbout: ["Mathematics", "Computational physics", "Quantum computing", "Lattice gauge theory", "Scientific computing"],
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
