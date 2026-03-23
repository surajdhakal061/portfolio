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
  title: "Suraj Dhakal — Backend Engineer",
  description:
    "Backend developer specializing in Java, Spring Boot, Spring Security, JWT authentication, REST APIs, and scalable system design. Based in Pokhara, Nepal.",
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
    title: "Suraj Dhakal — Backend Engineer",
    description:
      "Building secure, scalable backend systems and event-driven architectures.",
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
