import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Suraj Dhakal // RPG Terminal",
  description:
    "An interactive terminal portfolio for Suraj Dhakal, backend engineer focused on Java, Spring Boot, secure APIs, and scalable systems.",
  keywords: [
    "Suraj Dhakal",
    "Backend Engineer",
    "Java",
    "Spring Boot",
    "REST API",
    "Nepal",
  ],
  authors: [{ name: "Suraj Dhakal" }],
  openGraph: {
    title: "Suraj Dhakal // RPG Terminal",
    description: "Building secure, scalable backend systems in an interactive retro terminal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
