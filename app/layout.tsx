import Script from "next/script";
import { Bebas_Neue, Inter, Lora } from "next/font/google";
import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Ta Bat — The Ekasi Intellectual",
  description:
    "Kwaito roots. Xhosa Trap futures. Stories straight from the stoep.",
  openGraph: {
    title: "Ta Bat — The Ekasi Intellectual",
    description: "Kwaito roots. Xhosa Trap futures. Stories straight from the stoep.",
    images: ["/hero/ta-bat-portrait.jpeg"],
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
      className={`${bebasNeue.variable} ${lora.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-charcoal">
        <CartProvider>
          <Nav />
          {children}
          <CartDrawer />
        </CartProvider>
        <Script id="google-analytics" strategy="afterInteractive">{`
          (function () {
            if (location.hostname !== 'tabat.umculo.app') return;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            gtag('js', new Date());
            gtag('config', 'G-BC7YVC4X7L');

            const script = document.createElement('script');
            script.async = true;
            script.src = 'https://www.googletagmanager.com/gtag/js?id=G-BC7YVC4X7L';
            document.head.appendChild(script);
          })();
        `}</Script>
      </body>
    </html>
  );
}
