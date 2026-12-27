import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/sidebar";

export const metadata: Metadata = {
  title: "Daniel Lin | Mechatronics + AI Engineering",
  description: "Personal portfolio of Daniel Lin",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative min-h-screen bg-[#0d1411] text-[#9bb0a5] font-sans antialiased selection:bg-amber-400/20 selection:text-amber-300 overflow-x-hidden">
        <Sidebar />
        {children}
      </body>
    </html>
  );
}
