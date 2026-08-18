import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fankar Online - Pakistan's Premier Online Artist Booking Portal",
  description:
    "Book your favorite Artists, Singers, Actors, Qawwals, Bands & Performers across Pakistan. Fankar Online is Pakistan's leading and first Online Artist Booking Portal.",
  keywords: [
    "Artist Booking Pakistan",
    "Book Atif Aslam",
    "Book Rahat Fateh Ali Khan",
    "Book Abida Parveen",
    "Book Kaifi Khalil",
    "Qawwali booking Lahore Karachi",
    "Wedding Singer Booking",
    "Corporate Event Artists",
    "Fankar Online"
  ],
  openGraph: {
    title: "Fankar Online - Online Artist Booking",
    description: "Book your favorite Artists, Singers, Actors & Performers. First & Largest Online Artist Booking Portal of Pakistan.",
    url: "https://fankaronline.com/",
    siteName: "Fankar Online",
    images: [
      {
        url: "https://fankaronline.com/content/uploads/2025/01/logo-fankar-online-Golden-Black-png-1024x618.png",
        width: 1024,
        height: 618,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#07080b] text-zinc-100 antialiased selection:bg-amber-400 selection:text-zinc-950 font-['Plus_Jakarta_Sans',sans-serif]">
        {children}
      </body>
    </html>
  );
}
