import type { Metadata } from "next";
import { Noto_Sans_Thai, Geist_Mono } from "next/font/google"; 
import "./globals.css";


const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "PSU Library Service Hub",
  description: "ระบบจัดการคำขอใช้บริการห้องสมุด มหาวิทยาลัยสงขลานครินทร์",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th" 
      className={`${notoSansThai.variable} ${geistMono.variable} h-full antialiased`} 
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}