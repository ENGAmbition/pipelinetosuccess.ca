import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "@/styles/globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Pipeline to Success | Terms of Service",
  description:
    "Pipeline to Success is a non-profit organization at the University of Guelph.",
  keywords: [
    "pipeline to success",
    "non-profit",
    "organization",
    "student",
    "university",
    "guelph",
    "MCAT",
    "mastery",
    "clinical",
    "experience",
    "research",
    "volunteer",
    "connect",
    "training",
    "healthcare",
    "initiative",
    "opportunities",
    "departments",
    "exposure",
    "workshops",
    "seminars",
    "resources",
  ],
  authors: [
    {
      name: "Pipeline to Success",
      url: "https://pipelinetosuccess.ca",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
