import type { Metadata } from "next";
import "../styles/globals.css";
import { Roboto } from 'next/font/google';
import Navbar from "@/components/header/Navbar";
import UserCard from "@/components/userCard/UserCard";

const roboto = Roboto({
  weight: ['100', '300', '500', '400', '700', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "GeoTactica - Home",
  description: "...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased`}
      >
        <Navbar/>
        <div className="content">
          <UserCard id=""/>
          {children}
        </div>
      </body>
    </html>
  );
}
