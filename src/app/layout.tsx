import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://baree.be"),
  title: "Siebe Barée",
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
