import type React from "react";
import Footer from "@/components/landing-page/footer";
import Navbar from "@/components/landing-page/navigation-bar";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
