import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";


import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

const siteDescription =
  "Technical artist and gameplay programmer. Shaders, rigging, tools and gameplay systems in Unreal Engine 5 and Unity.";

// On Vercel, relative OG image URLs resolve against the production URL
// automatically (VERCEL_PROJECT_PRODUCTION_URL). Set metadataBase here once
// a custom domain exists.
export const metadata: Metadata = {
  title: {
    default: "Jad Boukentar · Technical Artist",
    template: "%s | Jad Boukentar",
  },
  description: siteDescription,
  openGraph: {
    siteName: "Jad Boukentar",
    type: "website",
    description: siteDescription,
    images: [{ url: "/menus/landing.webp", alt: "Jad Boukentar portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${sora.variable}`}>
        {children}
      </body>
    </html>
  );
}