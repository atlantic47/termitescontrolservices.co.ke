import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site, siteSchema } from "@/lib/business";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["400", "500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.termitescontrolservices.co.ke"),
  title: "Termites Control Services Kenya | Termite Treatment by Pestraid Kenya",
  description: "Termite inspection, pre-construction and post-construction termite treatment across Kenya. Termites Control Services Kenya is a Pestraid Kenya service. Call 0710 907 628.",
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: site.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE">
      <body className={`${inter.variable} ${montserrat.variable} flex flex-col min-h-screen`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema()) }}
        />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
