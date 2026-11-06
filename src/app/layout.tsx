import type { Metadata,Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Jomapet Pharmacy - Quality Healthcare Products",
  description: "Trusted online pharmacy  with prescription services, health products, and professional consultation.",
  
  keywords: 'pharmacy, medicines, prescriptions, health products, drugstore, online pharmacy',
  // generator: 'v0.app',
  openGraph: {
    title: 'Jomapett Pharmacy',
    description: 'Your trusted online pharmacy for quality health products and prescription services',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2563EB' },
    { media: '(prefers-color-scheme: dark)', color: '#1e40af' },
  ],
    width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background scroll-smooth`}
    >
      <body className={`${geistSans.className} antialiased`}>{children}</body>
    </html>
  );
}
