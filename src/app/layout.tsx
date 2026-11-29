import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vallabhdental.in"),
  title: "Vallabh Dental Care | Best Dentist in Gomti Nagar, Lucknow | Book Appointment",
  description: "⭐ 5.0 Rated Dental Clinic in Sector 6, Khargapur, Gomti Nagar led by Dr. Medha Upadhyay (MDS). 100% Sterilized & Painless RCT, Implants & Braces. 📲 Book Appointment: +91 92361 63027.",
  keywords: [
    "Dr. Medha Upadhyay",
    "Best Dentist in Gomti Nagar",
    "Dental Clinic in Sector 6 Gomti Nagar",
    "Top Dentist in Khargapur",
    "Painless Root Canal Lucknow",
    "Dental Implants Gomti Nagar",
    "Dentist in Lucknow",
    "Vallabh Dental Care",
    "Most Hygienic Dental Clinic Lucknow"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vallabhdental.in",
    siteName: "Vallabh Dental Care",
    title: "Vallabh Dental Care | Best Dentist in Gomti Nagar, Lucknow",
    description: "Where 100% Sterilization Meets Painless Dental Care. Led by Dr. Medha Upadhyay (BDS, MDS Prosthodontics) in Sector 6, Khargapur, Gomti Nagar.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Vallabh Dental Care Clinic Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vallabh Dental Care | Best Dentist in Gomti Nagar, Lucknow",
    description: "Where 100% Sterilization Meets Painless Dental Care. Sector 6, Khargapur, Gomti Nagar.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon-192x192.png",
    apple: [
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Favicon Guidelines: Explicit 48px multiple favicons for SERP extraction */}
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/favicon-192x192.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased overflow-x-clip max-w-full">
        <Header />
        {children}
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
