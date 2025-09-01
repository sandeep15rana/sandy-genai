import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IndiaChat Web",
  description: "WhatsApp-style chat for the web",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased text-gray-900 bg-white">
        {children}
      </body>
    </html>
  );
}
