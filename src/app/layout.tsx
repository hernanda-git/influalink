import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ConditionalNavbar from "../components/ConditionalNavbar";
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
  title: {
    default: "Influalink.io - Connect with Top Influencers",
    template: "%s | Influalink.io"
  },
  description: "Discover and connect with verified influencers across TikTok, Instagram, YouTube, and more. Access exclusive collaborations, authentic content, and direct partnerships with top creators worldwide.",
  keywords: [
    "influencers",
    "social media marketing",
    "brand collaborations",
    "content creators",
    "TikTok influencers",
    "Instagram influencers",
    "YouTube creators",
    "influencer marketing platform",
    "brand partnerships",
    "creator economy",
    "digital marketing"
  ],
  authors: [{ name: "Influalink Team" }],
  creator: "Influalink.io",
  publisher: "Influalink.io",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://influalink.io'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://influalink.io',
    title: 'Influalink.io - Connect with Top Influencers',
    description: 'Discover and connect with verified influencers across TikTok, Instagram, YouTube, and more. Access exclusive collaborations and authentic content partnerships.',
    siteName: 'Influalink.io',
    images: [
      {
        url: '/images/influalink.png',
        width: 1200,
        height: 630,
        alt: 'Influalink.io - Influencer Marketing Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Influalink.io - Connect with Top Influencers',
    description: 'Discover and connect with verified influencers across TikTok, Instagram, YouTube, and more. Access exclusive collaborations and authentic content partnerships.',
    creator: '@influalink',
    images: ['/images/influalink.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/influalink.ico',
    shortcut: '/images/influalink.ico',
    apple: '/images/influalink.png',
  },
  manifest: '/manifest.json',
  category: 'marketing',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="dns-prefetch" href="//picsum.photos" />
        <link rel="dns-prefetch" href="//images.unsplash.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        <ConditionalNavbar />
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
            },
          }}
        />
      </body>
    </html>
  );
}
