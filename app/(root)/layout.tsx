import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import MediaPlayer from "@/components/shared/media-player";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={<div className="h-[120px] bg-daura-cream" />}>
        <Navbar />
      </Suspense>
      <div className="flex-1">{children}</div>
      <Footer />
      <MediaPlayer />
    </div>
  );
}
