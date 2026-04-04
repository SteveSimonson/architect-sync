import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Architect Sync | Fluid Architect",
  description: "Real-time synchronization between Dropbox media assets and GHL social scheduler",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body>{children}</body>
    </html>
  );
}
