import type { Metadata } from "next";
import { Be_Vietnam_Pro, Oxanium } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const display = Oxanium({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ĐTCL Meta — Đội Hình Mạnh Nhất Đấu Trường Chân Lý",
  description:
    "Cẩm nang Đấu Trường Chân Lý: đội hình meta mạnh nhất, sơ đồ hex 28 ô, trang bị BiS, lõi công nghệ và trợ lý AI huấn luyện.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${display.variable} ${body.variable} min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-amber-500 selection:text-slate-950`}
        style={{ fontFamily: "var(--font-body), sans-serif" }}
      >
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
