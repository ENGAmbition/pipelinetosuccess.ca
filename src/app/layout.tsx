import { type Metadata, type Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--archivo",
});

const NAME = "Pipeline to Success";
const DESCRIPTION =
  "A student club at the University of Guelph that helps you get into clinics, research and MCAT prep.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.pipelinetosuccess.ca"),
  title: { default: NAME, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  openGraph: { title: NAME, description: DESCRIPTION, siteName: NAME },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#184e95" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
