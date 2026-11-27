import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/standard.css";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${SITE.name}: discover and track games`, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export const viewport: Viewport = { themeColor: "#11101c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-16 md:pb-0">
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
