import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/global/Header";
import { Footer } from "@/components/global/Footer";
import { CartDrawer } from "@/components/global/CartDrawer";
import { SearchDialog } from "@/components/global/SearchDialog";
import { QuickViewModal } from "@/components/shared/QuickViewModal";
import { StoreHydrator } from "@/components/global/StoreHydrator";
import { SmoothScrollProvider } from "@/components/global/SmoothScrollProvider";
import { EntrySplash } from "@/components/global/EntrySplash";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "NOOLAM — Heritage, Woven for Every Generation",
    template: "%s · NOOLAM",
  },
  description:
    "NOOLAM — premium Indian occasionwear for Women, Men and Kids. Heritage silk sarees, tailored menswear and festive little-one styling.",
  metadataBase: new URL("https://noolam.example.com"),
  openGraph: {
    title: "NOOLAM — Heritage, Woven for Every Generation",
    description: "Three worlds of Indian occasionwear — Women, Men and Kids. One enduring love for the details.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <StoreHydrator />
        <EntrySplash />
        <SmoothScrollProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchDialog />
          <QuickViewModal />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
