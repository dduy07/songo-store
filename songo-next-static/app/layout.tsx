import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "SONGO — Static Next.js Fashion Store",
  description: "Streetwear e-commerce mockup bằng Next.js static export.",
  openGraph: {
    title: "SONGO",
    description: "Streetwear studio with editorial energy."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <AppProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </AppProvider>
      </body>
    </html>
  );
}
