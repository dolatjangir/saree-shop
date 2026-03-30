import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saanjh Sarees – Elegance in Every Drape",
  description: "Premium handpicked sarees – Silk, Wedding, Party Wear, Cotton and more. Shop the finest Indian ethnic wear collection.",
  keywords: "saree shop, silk sarees, wedding sarees, Indian ethnic wear, premium sarees",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
