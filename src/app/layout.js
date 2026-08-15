import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./_component/_footer/Footer";
import Navbar from "./_component/_navbar/Navbar";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
// export const instant = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// app/layout.js
export const metadata = {
  metadataBase: new URL("https://techlaptops.com"), // replace with your real domain
  title: {
    default: "TechLaptops — Graded New & Used Laptops",
    template: "%s | TechLaptops",
  },
  description:
    "Buy new and second-hand laptops, graded and inspected on 30+ points with a 6-month warranty. Sell your old laptop for an instant quote and get paid in 48 hours.",
  keywords: [
    "used laptops",
    "refurbished laptops",
    "second hand laptops",
    "sell laptop",
    "graded laptops",
    "MacBook",
    "Dell",
    "HP",
    "Lenovo",
  ],
  authors: [{ name: "TechLaptops" }],
  creator: "TechLaptops",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techlaptops.com",
    siteName: "TechLaptops",
    title: "TechLaptops — Graded New & Used Laptops",
    description:
      "Every laptop graded, inspected, and warrantied. Buy with confidence or sell yours for an instant quote.",
    images: [
      {
        url: "/og-image.png", // 1200x630, add this to /public
        width: 1200,
        height: 630,
        alt: "TechLaptops — Graded New & Used Laptops",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechLaptops — Graded New & Used Laptops",
    description:
      "Every laptop graded, inspected, and warrantied. Buy with confidence or sell yours for an instant quote.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        

        <Navbar/>
      
        {children}
        <Footer/>
      </body>
    </html>
  );
}
