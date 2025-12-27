import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TournaTrack - Free Tournament Bracket Manager | No Ads, No Login",
  description: "Set up single or double elimination brackets fast. Free, no ads! Perfect for darts, billiards, foosball, and more. Quick tournament setup in 60 seconds.",
  keywords: "tournament bracket, single elimination, double elimination, darts tournament, billiards tournament, foosball tournament, free tournament app",
  openGraph: {
    title: "TournaTrack - Free Tournament Bracket Manager",
    description: "Set up single or double elimination brackets fast. Free, no ads!",
    images: ["/assets/Link Card Preview Image - 1200x628.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

