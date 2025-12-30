import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/layout/NavBar";
export const metadata: Metadata = {
  title: "The Integal Cup",
  description: "A tournamnet for maths topics. Based in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="pb-[48px]">
        {children}
        <NavBar/>
      </body>
    </html>
  );
}
