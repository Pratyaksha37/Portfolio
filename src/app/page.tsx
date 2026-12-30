"use client";

import Terminal from "@/components/Terminal";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MatrixRain from "@/components/MatrixRain";

export default function Home() {
  return (
    <div className="relative h-dvh w-full flex flex-col bg-[var(--bg)] overflow-hidden">
      {/* Full-page rain sits behind everything; the UI layers are translucent. */}
      <MatrixRain opacity={0.7} />
      <div className="scanline" />
      <Header />
      <main className="relative z-10 flex-1 flex flex-col min-h-0">
        <Terminal />
      </main>
      <Footer />
    </div>
  );
}
