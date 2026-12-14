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
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tabat.umculo.app",
  ),
  title: "Ta Bat — The Ekasi Intellectual",
  description:
    "Kwaito roots. Xhosa Trap futures. Stories straight from the stoep.",
  openGraph: {
    title: "Ta Bat — The Ekasi Intellectual",
    description: "Kwaito roots. Xhosa Trap futures. Stories straight from the stoep.",
    images: ["/hero/ta-bat-portrait.jpeg"],
    type: "website",
    url: "/",
    siteName: "Ta Bat",
    locale: "en_ZA",
  },
  twitter: {
    card: "summary_large_image",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({"@context": "https://schema.org", "@graph": [{"@type": "MusicGroup", "@id": "https://tabat.umculo.app/#artist", "name": "Ta Bat", "url": "https://tabat.umculo.app", "image": "https://tabat.umculo.app/hero/ta-bat-portrait.jpeg", "genre": ["Kwaito", "Xhosa trap"]}, {"@type": "WebSite", "@id": "https://tabat.umculo.app/#website", "url": "https://tabat.umculo.app", "name": "Ta Bat", "inLanguage": "en-ZA", "about": {"@id": "https://tabat.umculo.app/#artist"}}]}),
          }}
        />
      </body>
    </html>
  );
}
