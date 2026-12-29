import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";

const handwriting = localFont({
  src: "../../public/fonts/handwritten.ttf",
  variable: "--font-handwriting",
});
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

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
    <html lang="en" className={`${handwriting.variable} ${plusJakartaSans.variable}`}>
      <body
        className="relative min-h-screen overflow-x-hidden bg-[#171719] font-sans leading-relaxed text-[#aaa9b2] antialiased selection:bg-amber-400/20 selection:text-amber-300"
      >
        <div className="relative mx-auto min-h-screen w-full max-w-[1100px] md:grid md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)_240px]">
          <LeftSidebar />
          {children}
          <RightSidebar />
        </div>
      </body>
    </html>
  );
}
