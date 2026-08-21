import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Ali. Dev — AI & Machine Learning Developer",
  description:
    "Ahmed Ali is an AI and Machine Learning Developer focused on Python, intelligent systems, machine learning, and practical AI applications.",
  keywords: [
    "Ahmed Ali",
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
  authors: [{ name: "Ahmed Ali Abd El-Latif Elwekil" }],
  creator: "Ahmed Ali Abd El-Latif Elwekil",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Ahmed Ali. Dev — AI & Machine Learning Developer",
    description:
      "Ahmed Ali is an AI and Machine Learning Developer focused on Python, intelligent systems, machine learning, and practical AI applications.",
    siteName: "Ahmed Ali. Dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Ali. Dev — AI & Machine Learning Developer",
    description:
      "Ahmed Ali is an AI and Machine Learning Developer focused on Python, intelligent systems, machine learning, and practical AI applications.",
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
