import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { SearchOverlay } from "@/components/SearchOverlay";
import { CartDrawer } from "@/components/CartDrawer";
import { Toast } from "@/components/Toast";
import { Footer } from "@/components/Footer";
import { PageViewTracker } from "@/components/PageViewTracker";
import { buildMenus } from "@/components/nav/mega";
import { getChakras, getCollections, getRail } from "@/lib/catalog";
import { shopifyEnabled } from "@/lib/shopify/config";
import { brand, palette } from "@/theme/tokens";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: `${brand.eyebrow}. Chakra-led handmade pieces: wall hangings, figurines, earrings, bag charms, mugs, jewellery and mufflers.`,
  openGraph: { siteName: brand.name, type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: palette.ink };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [chakras, collections, picks, fresh] = await Promise.all([getChakras(), getCollections(), getRail("cartPicks"), getRail("fresh")]);
  const menus = buildMenus(chakras, collections);
  const featured = fresh.slice(0, 7);
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      {shopifyEnabled && (
        <head>
          {/* Not async: Hydrogen sets the bag up at DOMContentLoaded and needs this to have run by then. Module scripts are deferred, so it doesn't block rendering. */}
          {/* eslint-disable-next-line @next/next/no-sync-scripts */}
          <script type="module" src="https://cdn.shopify.com/storefront/standard-actions.js" />
        </head>
      )}
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Skip to content
        </a>
        <StoreProvider shopify={shopifyEnabled}>
          <PageViewTracker />
          <AnnouncementBar variant="desktop" />
          <Header menus={menus} featured={featured} />
          <Toast />
          <main id="main">{children}</main>
          <Footer />
          <SearchOverlay featured={featured} />
          <CartDrawer picks={picks} />
        </StoreProvider>
      </body>
    </html>
  );
}
