import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Ali · AI Player — Machine Learning Engineer",
  description:
    "Ahmed Ali is a machine learning engineer. AI Player is where the work lives: tabular ML systems, the decisions behind them, and the numbers that survived review.",
  keywords: [
    "Ahmed Ali",
    "AI Player",
    "AI Developer",
    "Machine Learning",
    "Python",
    "Portfolio",
    "Egypt",
    "Intelligent Systems",
    "TKS",
    "USAII",
    "GenShield",
  ],
  authors: [{ name: "Ahmed Ali" }],
  creator: "Ahmed Ali",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Ahmed Ali · AI Player — Machine Learning Engineer",
    description:
      "Ahmed Ali is a machine learning engineer. AI Player is where the work lives: tabular ML systems, the decisions behind them, and the numbers that survived review.",
    siteName: "AI Player",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Ali · AI Player — Machine Learning Engineer",
    description:
      "Ahmed Ali is a machine learning engineer. AI Player is where the work lives: tabular ML systems, the decisions behind them, and the numbers that survived review.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-[#080a0f] text-slate-200 antialiased">{children}</body>
    </html>
  );
}
