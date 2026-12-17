import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FloatingDockDemo } from "@/components/wrapped/floating-dock";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";

const jetbrainsMono = JetBrains_Mono({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jb",
});

export const metadata: Metadata = {
  title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE",
  description:
    "DevOps Engineer & AWS Cloud Architect specializing in infrastructure automation, CI/CD pipelines, Kubernetes orchestration, and cloud-native solutions. Building reliable, scalable, and secure systems.",
  keywords: [
    "DevOps Engineer",
    "AWS Cloud Architect",
    "Kubernetes Engineer",
    "Infrastructure as Code",
    "CI/CD Pipeline",
    "Site Reliability Engineer",
    "Terraform",
    "Cloud Automation",
    "Anas Altaf",
    "AWS DevOps",
  ],
  authors: [{ name: "Anas Altaf" }],
  creator: "Anas Altaf",
  publisher: "Anas Altaf",
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL("https://anasaltaf.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE",
    description:
      "DevOps Engineer & AWS Cloud Architect specializing in infrastructure automation, CI/CD pipelines, and Kubernetes orchestration.",
    url: "https://anasaltaf.dev",
    siteName: "Anas Altaf",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Anas Altaf - DevOps Engineer" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anas Altaf - DevOps Engineer | AWS Cloud Architect | SRE",
    description:
      "DevOps Engineer & AWS Cloud Architect specializing in infrastructure automation, CI/CD pipelines, and Kubernetes orchestration.",
    images: ["/og-image.jpg"],
    creator: "@anas0altaf",
    site: "@anas0altaf",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: { index: true, follow: true, noimageindex: false, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "your-google-site-verification-code" },
  other: {
    "msapplication-TileColor": "#030508",
    "theme-color": "#030508",
    "application-name": "Anas Altaf",
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" prefix="og: https://ogp.me/ns#" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Anas Altaf",
              jobTitle: "DevOps Engineer & AWS Cloud Architect",
              description: "DevOps Engineer specializing in AWS cloud architecture, CI/CD automation, Kubernetes orchestration, and Infrastructure as Code.",
              url: "https://anasaltaf.dev",
              email: "anasaltaf35@gmail.com",
              sameAs: [
                "https://github.com/Anas-Altaf",
                "https://linkedin.com/in/anasaltaf",
                "https://twitter.com/anas0altaf",
              ],
              knowsAbout: ["DevOps", "AWS", "Kubernetes", "Terraform", "CI/CD", "Docker", "Infrastructure as Code", "Site Reliability Engineering"],
            }),
          }}
        />
      </head>
      <body className={`${jetbrainsMono.variable} font-[family-name:var(--font-jb)] antialiased`}>
        <ThemeProvider>
          <CustomCursor />
          {children}
          <FloatingDockDemo />
        </ThemeProvider>
        <Analytics />
        <GoogleAnalytics gaId="your-ga4-measurement-id" />
      </body>
    </html>
  );
}
