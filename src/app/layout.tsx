import type { Metadata } from "next";
import { ContactButtons } from "@/components/ContactButtons";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} · Wedding estate in Jaipur`,
    template: `%s · ${site.name}`,
  },
  description:
    "Chandni Lawn is a fictional Jaipur wedding lawn: one venue, a filterable gallery, facilities, and indicative tariffs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f6f1e8] pb-24 text-[#1c1915] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ContactButtons />
      </body>
    </html>
  );
}
