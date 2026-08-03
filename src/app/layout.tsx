import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ojuara.tech"),
  title: "Douglas Moraes | Senior Backend Developer",
  description: "Senior Backend Developer especializado em Java, Spring Boot, AWS e arquitetura de microsserviços.",
  keywords: ["Software Engineer", "Backend Developer", "Java", "Spring Boot", "AWS", "Kafka", "Microservices", "Douglas Moraes"],
  authors: [{ name: "Douglas Moraes" }],
  creator: "Douglas Moraes",
  openGraph: {
    title: "Douglas Moraes | Software Engineer",
    description: "Senior Backend Developer especializado em Java, Spring Boot, AWS e arquitetura de microsserviços.",
    url: "https://ojuara.tech",
    siteName: "Douglas Moraes Portfolio",
    images: [
      {
        url: "/profile.png", // Assuming profile.png works well as an OG image, though 1200x630 is ideal.
        width: 800,
        height: 800,
        alt: "Douglas Moraes",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary", // profile.png is square/portrait, so 'summary' might work better than 'summary_large_image' unless cropped. User specifically asked for profile.png.
    title: "Douglas Moraes | Software Engineer",
    description: "Senior Backend Developer specialized in building robust APIs, microservices, and scalable architectures with Java, Spring Boot, and AWS.",
    images: ["/profile.png"],
    creator: "@douglas4t",
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
