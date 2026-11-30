import { DM_Sans, Barlow } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/lib/CartContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dmSans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

/* =========================
   SEO METADATA (GLOBAL)
========================= */
export const metadata = {
  title: {
    default: "Modern Barbershop",
    template: "%s | Modern Barbershop",
  },

  description:
    "Modern Barbershop menghadirkan pengalaman grooming premium dengan layanan haircut, beard trim, hot towel shave, dan styling profesional untuk pria modern.",

  keywords: [
    "Barbershop",
    "Modern Barbershop",
    "Haircut",
    "Beard Trim",
    "Skin Fade",
    "Hot Towel Shave",
    "Men Grooming",
    "Barber Jakarta",
    "Premium Barbershop",
  ],

  authors: [{ name: "Modern Barbershop" }],

  creator: "Modern Barbershop",

  metadataBase: new URL("https://modernbarbershop.com"),

  openGraph: {
    title: "Modern Barbershop",

    description:
      "Premium grooming experience with professional haircut and barber services.",

    url: "https://modernbarbershop.com",

    siteName: "Modern Barbershop",

    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Modern Barbershop",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Modern Barbershop",

    description:
      "Premium grooming experience with professional haircut and barber services.",

    images: ["/assets/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`
          ${dmSans.variable}
          ${barlow.variable}
          antialiased
          bg-background
          text-primary
        `}
      >
        <ThemeProvider>
          <CartProvider>
            <Header />

            {children}

            <Footer />
          </CartProvider>
        </ThemeProvider>

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",

              "@type": "Barbershop",

              name: "Modern Barbershop",

              image:
                "https://modernbarbershop.com/assets/og-image.png",

              url: "https://modernbarbershop.com",

              telephone: "+62-21-1234-5678",

              address: {
                "@type": "PostalAddress",

                streetAddress: "Jl. Sudirman No. 25",

                addressLocality: "Jakarta",

                addressCountry: "ID",
              },

              sameAs: [
                "https://facebook.com",
                "https://instagram.com",
                "https://x.com",
              ],

              priceRange: "$$",

              servesCuisine: undefined,
            }),
          }}
        />
      </body>
    </html>
  );
}